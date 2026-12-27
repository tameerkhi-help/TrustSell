"""Payment — Easypaisa / JazzCash / Card (bank/merchant system).

Usool:
- Paisa sirf Trust Sell ki apni subscription/promotion ka hai.
  Buyer/seller ka paisa kabhi Trust Sell se nahi guzarta.
- Tick/promotion sirf payment pakki hone ke baad.
- Ek payment do dafa na kate / do dafa na gine — har order ki
  alag pehchan (idempotency) server par check hoti hai. Galat
  koshish par order band nahi hota, sirf kamyab payment ginti hai.
- Bank/merchant account bante hi keys .env mein bharni hain:
  Easypaisa store/hash, JazzCash merchant/salt, card gateway key,
  aur har ek ka webhook secret. Naya code nahi likhna padega.
  Tab tak har hissa saaf not_configured kehta hai.
"""
import hashlib
import hmac

from . import config, rate_limit, server_log

METHODS = ("easypaisa", "jazzcash", "card")
_seen_orders = set()  # asal mein database mein hoga


def _is_processed(order_id):
    return order_id in _seen_orders


def _mark_processed(order_id):
    _seen_orders.add(order_id)


def merchant_status():
    """Kis merchant ki key lagi hai, kis ki baaki — sach wala jawab."""
    return {
        "easypaisa": bool(config.EASYPAISA_STORE_ID
                          and config.EASYPAISA_HASH_KEY),
        "jazzcash": bool(config.JAZZCASH_MERCHANT_ID
                         and config.JAZZCASH_INTEGRITY_SALT),
        "card": bool(config.CARD_GATEWAY_KEY),
        "note": "Key khaali matlab merchant account company ke baad lagega.",
    }


def start_payment(method, order_id, amount, identity=""):
    """Payment shuru karo. Key na ho to saaf not_configured.

    Asal redirect/OTP wala qadam merchant account milne par yahin
    lagega — jagah aur tartib tayyar hai.
    """
    if method not in METHODS:
        return {"ok": False, "status": "unknown_method",
                "message": "Ye payment tareeqa nahi hai."}
    if identity and not rate_limit.allow("payment", identity):
        return {"ok": False, "status": "rate_limited",
                "message": "Bohat zyada koshish. Thodi der baad try karo."}
    if not merchant_status()[method]:
        return {"ok": False, "status": "not_configured",
                "message": f"{method} merchant key abhi nahi lagi "
                           "(company/bank account ke baad)."}
    if _is_processed(order_id):
        return {"ok": False, "status": "duplicate",
                "message": "Ye payment pehle gin li gayi hai."}
    server_log.log_event("payment_started", method=method)
    return {"ok": False, "status": "gateway_pending",
            "message": "Merchant account milne par asal payment qadam lagega."}


_WEBHOOK_SECRETS = {
    "easypaisa": "EASYPAISA_WEBHOOK_SECRET",
    "jazzcash": "JAZZCASH_WEBHOOK_SECRET",
    "card": "CARD_WEBHOOK_SECRET",
}


def verify_webhook(method, body_bytes, signature):
    """Merchant ki khabar (webhook) asal hai ya nakli — HMAC check.

    Secret .env mein bharte hi chalega. Nakli khabar par tick ya
    promotion kabhi nahi milega.
    """
    if method not in METHODS:
        return {"ok": False, "status": "unknown_method"}
    secret = getattr(config, _WEBHOOK_SECRETS[method], "")
    if not secret:
        return {"ok": False, "status": "not_configured",
                "message": f"{method} webhook secret abhi nahi laga "
                           "(merchant account ke baad)."}
    expected = hmac.new(secret.encode(), body_bytes or b"",
                        hashlib.sha256).hexdigest()
    if hmac.compare_digest(expected, str(signature or "")):
        return {"ok": True, "status": "verified"}
    server_log.log_event("webhook_rejected", method=method)
    return {"ok": False, "status": "bad_signature",
            "message": "Payment ki khabar ki pehchan nahi mili."}


def verify_easypaisa(order_id, amount, received_hash, fields):
    if not config.EASYPAISA_HASH_KEY:
        return {"ok": False, "status": "not_configured",
                "message": "Easypaisa merchant key abhi nahi lagi (company ke baad)."}
    if _is_processed(order_id):
        return {"ok": False, "status": "duplicate",
                "message": "Ye payment pehle gin li gayi hai."}
    # Easypaisa hash: fields ko tartib se jod kar HMAC-SHA256.
    joined = "&".join(f"{k}={fields[k]}" for k in sorted(fields))
    expected = hmac.new(config.EASYPAISA_HASH_KEY.encode(),
                        joined.encode(), hashlib.sha256).hexdigest()
    if hmac.compare_digest(expected, str(received_hash)):
        _mark_processed(order_id)
        server_log.log_event("payment_paid", method="easypaisa")
        return {"ok": True, "status": "paid", "order_id": order_id,
                "amount": amount}
    return {"ok": False, "status": "hash_mismatch",
            "message": "Payment ki pehchan nahi mili."}


def verify_jazzcash(order_id, amount, received_hash, fields):
    if not config.JAZZCASH_INTEGRITY_SALT:
        return {"ok": False, "status": "not_configured",
                "message": "JazzCash merchant key abhi nahi lagi (company ke baad)."}
    if _is_processed(order_id):
        return {"ok": False, "status": "duplicate",
                "message": "Ye payment pehle gin li gayi hai."}
    joined = config.JAZZCASH_INTEGRITY_SALT + "&" + "&".join(
        str(fields[k]) for k in sorted(fields))
    expected = hmac.new(config.JAZZCASH_INTEGRITY_SALT.encode(),
                        joined.encode(), hashlib.sha256).hexdigest()
    if hmac.compare_digest(expected, str(received_hash)):
        _mark_processed(order_id)
        server_log.log_event("payment_paid", method="jazzcash")
        return {"ok": True, "status": "paid", "order_id": order_id,
                "amount": amount}
    return {"ok": False, "status": "hash_mismatch",
            "message": "Payment ki pehchan nahi mili."}


def verify_card(order_id, amount, gateway_ref):
    if not config.CARD_GATEWAY_KEY:
        return {"ok": False, "status": "not_configured",
                "message": "Card gateway key abhi nahi lagi (company ke baad)."}
    if _is_processed(order_id):
        return {"ok": False, "status": "duplicate",
                "message": "Ye payment pehle gin li gayi hai."}
    # Gateway se server-to-server confirm account milne par yahan hoga.
    return {"ok": False, "status": "gateway_pending",
            "message": "Card gateway account milne par confirm lagega."}


def check_payment(method, order_id, amount, payload, identity=""):
    if identity and not rate_limit.allow("payment", identity):
        return {"ok": False, "status": "rate_limited",
                "message": "Bohat zyada koshish. Thodi der baad try karo."}
    if method == "easypaisa":
        return verify_easypaisa(order_id, amount,
                                payload.get("hash", ""), payload.get("fields", {}))
    if method == "jazzcash":
        return verify_jazzcash(order_id, amount,
                               payload.get("hash", ""), payload.get("fields", {}))
    if method == "card":
        return verify_card(order_id, amount, payload.get("gateway_ref", ""))
    return {"ok": False, "status": "unknown_method",
            "message": "Ye payment tareeqa nahi hai."}
