"""OTP — 4-digit code, WhatsApp, SMS ya Email se.

Code server par banta hai, hash ho kar save hota hai, 10 minute mein
khatam, 5 galat koshish par band. Teenon raaste tayyar hain:

- WhatsApp: Meta WhatsApp Cloud API (company number ki key ke baad)
- SMS: provider API (account milte hi key + endpoint .env mein)
- Email: email provider API (masalan Resend, company domain ke baad)

Jis raaste ki key khaali ho, wo saaf not_configured kehta hai.
Code banana/check karna abhi se asal chal raha hai. Code log mein
kabhi nahi jata, user ko jawab mein kabhi nahi milta.
"""
import hashlib
import hmac
import json
import re
import secrets
import time
import urllib.request

from . import config, rate_limit, server_log, store

CODE_TTL = 600        # 10 minute
MAX_ATTEMPTS = 5
CHANNELS = ("whatsapp", "sms", "email")

_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
_PHONE_RE = re.compile(r"^\+?\d{10,15}$")


def _normalize(identity):
    return str(identity or "").strip().lower()


def _valid_identity(identity, channel):
    if channel == "email":
        return bool(_EMAIL_RE.match(identity))
    digits = identity.replace(" ", "").replace("-", "")
    return bool(_PHONE_RE.match(digits))


def _hash(identity, code):
    return hashlib.sha256(f"{identity}:{code}".encode()).hexdigest()


def generate(identity):
    """Naya 4-digit code banao aur hash save karo. Code wapas sirf
    bhejne wale hisse ko milta hai, user ko kabhi nahi."""
    identity = _normalize(identity)
    code = f"{secrets.randbelow(10000):04d}"
    store.save_otp(identity, _hash(identity, code), CODE_TTL)
    return code


def verify(identity, code):
    identity = _normalize(identity)
    if not rate_limit.allow("otp_verify", identity):
        return {"ok": False, "status": "rate_limited",
                "message": "Bohat zyada koshish. Thodi der baad phir try karo."}
    rec = store.get_otp(identity)
    if not rec:
        return {"ok": False, "status": "no_code",
                "message": "Is ke liye code nahi manga gaya."}
    if time.time() > rec["expires_at"]:
        store.clear_otp(identity)
        return {"ok": False, "status": "expired",
                "message": "Code khatam ho gaya, naya mango."}
    if rec["attempts"] >= MAX_ATTEMPTS:
        store.clear_otp(identity)
        return {"ok": False, "status": "locked",
                "message": "5 galat koshish ho gayi, naya code mango."}
    if hmac.compare_digest(rec["code_hash"], _hash(identity, str(code))):
        store.clear_otp(identity)
        server_log.log_event("otp_verified")
        return {"ok": True, "status": "verified",
                "message": "Pakka ho gaya."}
    store.bump_otp_attempt(identity)
    return {"ok": False, "status": "wrong_code",
            "message": "Code galat hai."}


def send_whatsapp(phone, code):
    """Meta WhatsApp Cloud API se OTP. Key company number ke baad."""
    if not (config.WHATSAPP_OTP_TOKEN and config.WHATSAPP_PHONE_ID):
        return {"ok": False, "status": "not_configured",
                "message": "WhatsApp OTP key abhi nahi lagi (company number ke baad)."}
    url = f"https://graph.facebook.com/v21.0/{config.WHATSAPP_PHONE_ID}/messages"
    payload = json.dumps({
        "messaging_product": "whatsapp",
        "to": phone,
        "type": "template",
        "template": {
            "name": config.WHATSAPP_OTP_TEMPLATE,
            "language": {"code": "en"},
            "components": [{
                "type": "body",
                "parameters": [{"type": "text", "text": code}],
            }],
        },
    }).encode()
    req = urllib.request.Request(url, data=payload, headers={
        "Authorization": f"Bearer {config.WHATSAPP_OTP_TOKEN}",
        "Content-Type": "application/json",
    })
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return {"ok": resp.status == 200, "status": "sent"}
    except Exception as exc:
        return {"ok": False, "status": "send_failed", "message": str(exc)}


def send_sms(phone, code):
    """SMS provider se OTP (shared short code 8584).

    Provider account milte hi .env mein TS_SMS_API_KEY aur
    TS_SMS_API_URL bharna hai — code yahi chalega.
    """
    if not (config.SMS_API_KEY and config.SMS_API_URL):
        return {"ok": False, "status": "not_configured",
                "message": "SMS OTP key/endpoint abhi nahi laga (company ke baad)."}
    payload = json.dumps({
        "to": phone,
        "from": config.SMS_SENDER,
        "message": f"Trust Sell code: {code}. 10 minute mein khatam ho jayega.",
    }).encode()
    req = urllib.request.Request(config.SMS_API_URL, data=payload, headers={
        "Authorization": f"Bearer {config.SMS_API_KEY}",
        "Content-Type": "application/json",
    })
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return {"ok": 200 <= resp.status < 300, "status": "sent"}
    except Exception as exc:
        return {"ok": False, "status": "send_failed", "message": str(exc)}


def send_email(email, code):
    """Email se OTP (masalan Resend). Key company domain ke baad.

    .env mein TS_EMAIL_OTP_API_KEY bharte hi chalega. Bhejne wala
    pata noreply@trustsell.pk hoga, is liye domain pehle chahiye.
    """
    if not config.EMAIL_OTP_API_KEY:
        return {"ok": False, "status": "not_configured",
                "message": "Email OTP key abhi nahi lagi (company domain ke baad)."}
    payload = json.dumps({
        "from": config.EMAIL_FROM,
        "to": [email],
        "subject": "Trust Sell verification code",
        "text": (f"Your Trust Sell code is {code}. "
                 "It expires in 10 minutes. "
                 "If you did not ask for this, ignore this email."),
    }).encode()
    req = urllib.request.Request(config.EMAIL_API_URL, data=payload, headers={
        "Authorization": f"Bearer {config.EMAIL_OTP_API_KEY}",
        "Content-Type": "application/json",
    })
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return {"ok": 200 <= resp.status < 300, "status": "sent"}
    except Exception as exc:
        return {"ok": False, "status": "send_failed", "message": str(exc)}


_SENDERS = {"whatsapp": send_whatsapp, "sms": send_sms, "email": send_email}


def request_otp(identity, channel="whatsapp"):
    """Poora flow: pehchan check -> limit -> code banao -> bhejo."""
    identity = _normalize(identity)
    channel = str(channel or "whatsapp").lower()
    if channel not in CHANNELS:
        return {"ok": False, "status": "unknown_channel",
                "message": "Sirf WhatsApp, SMS ya Email se code jata hai."}
    if not _valid_identity(identity, channel):
        return {"ok": False, "status": "invalid_identity",
                "message": ("Email theek likho." if channel == "email"
                            else "Mobile number theek likho.")}
    limit_action = "otp_email_send" if channel == "email" else "otp_send"
    if not rate_limit.allow(limit_action, identity):
        return {"ok": False, "status": "rate_limited",
                "message": "Bohat zyada code mange gaye. Thodi der baad try karo."}
    code = generate(identity)
    result = _SENDERS[channel](identity, code)
    result["channel"] = channel
    server_log.log_event("otp_requested", channel=channel,
                         status=result.get("status", ""))
    return result
