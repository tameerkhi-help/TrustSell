"""Trust Sell Python Server — chalane ke liye: python3 server.py

Website (GitHub Pages + Firebase) waisi hi rahegi. Ye server wo kaam
karta hai jo browser mein mehfooz nahi ho sakte: OTP (WhatsApp/SMS/
Email) key, payment checking, seller number sirf login baad, har ad
ka share page, chat notification, admin do-step, social direct post,
invisible captcha (sirf shak par), rate limit, log, backup, health.

Bina kisi extra install ke chalta hai (sirf Python stdlib).
"""
import json
import secrets
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

from app import (auth, backup, captcha, config, health, notifications,
                 otp, payments, seller_contact, server_log, share_page,
                 social_post, store)

MAX_BODY_BYTES = 64 * 1024  # is se bari request qabool nahi


def _demo_ad():
    # Test ad — asal mein ad Firestore se aayega.
    return {
        "id": "1000000001",
        "title": "LED TV 43 inch",
        "price_text": "Rs 65,000",
        "area": "Lyari, Karachi",
        "image_url": f"{config.SITE_URL}/img/og-cover.svg",
        "seller_phone": "0300-0000000",
        "exact_pin": {"lat": 0, "lng": 0},
    }


class Handler(BaseHTTPRequestHandler):
    def _headers(self, content_type, length):
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(length))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def _send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(status)
        self._headers("application/json; charset=utf-8", len(body))
        self.wfile.write(body)
        return status

    def _send_html(self, text, status=200):
        body = text.encode()
        self.send_response(status)
        self._headers("text/html; charset=utf-8", len(body))
        self.wfile.write(body)
        return status

    def _raw_body(self):
        length = int(self.headers.get("Content-Length") or 0)
        if length > MAX_BODY_BYTES:
            return None
        return self.rfile.read(length) if length else b""

    def _body(self, raw):
        if not raw:
            return {}
        try:
            data = json.loads(raw.decode() or "{}")
            return data if isinstance(data, dict) else {}
        except Exception:
            return {}

    def do_GET(self):
        started = time.time()
        path = urlparse(self.path).path
        if path == "/":
            status = self._send_json({
                "server": "Trust Sell Python Server",
                "status": "chal raha hai",
                "keys_lagi_hain": config.status(),
                "note": "Key khaali matlab wo hissa company/card ke baad chalega.",
            })
        elif path.startswith("/share/ad/"):
            ad_id = path.rsplit("/", 1)[-1]
            ad = store.get_ad(ad_id) or _demo_ad()
            status = self._send_html(share_page.ad_share_html(ad))
        elif path == "/health":
            result = health.health()
            status = self._send_json(result, 200 if result["ok"] else 503)
        elif path == "/payment/status":
            status = self._send_json(payments.merchant_status())
        else:
            status = self._send_json(
                {"ok": False, "status": "not_found"}, 404)
        server_log.log_event("request", method="GET", path=path,
                             status=status,
                             ms=int((time.time() - started) * 1000))

    def do_POST(self):
        started = time.time()
        path = urlparse(self.path).path
        raw = self._raw_body()
        if raw is None:
            status = self._send_json(
                {"ok": False, "status": "too_large",
                 "message": "Request bohat bari hai."}, 413)
            server_log.log_event("request", method="POST", path=path,
                                 status=status)
            return
        data = self._body(raw)
        token = self.headers.get("Authorization", "").replace("Bearer ", "")
        request_id = secrets.token_hex(4)

        if path == "/otp/request":
            identity = str(data.get("identity")
                           or data.get("email")
                           or data.get("phone", ""))
            status = self._send_json(otp.request_otp(
                identity, data.get("channel", "whatsapp")))
        elif path == "/otp/verify":
            identity = str(data.get("identity")
                           or data.get("email")
                           or data.get("phone", ""))
            status = self._send_json(otp.verify(
                identity, str(data.get("code", ""))))
        elif path == "/payment/start":
            status = self._send_json(payments.start_payment(
                data.get("method", ""), str(data.get("order_id", "")),
                data.get("amount"), identity=str(data.get("user_id", ""))))
        elif path == "/payment/check":
            status = self._send_json(payments.check_payment(
                data.get("method", ""), str(data.get("order_id", "")),
                data.get("amount"), data,
                identity=str(data.get("user_id", ""))))
        elif path.startswith("/payment/webhook/"):
            method = path.rsplit("/", 1)[-1]
            signature = self.headers.get("X-Signature", "")
            status = self._send_json(
                payments.verify_webhook(method, raw, signature))
        elif path == "/seller/contact":
            ad = store.get_ad(str(data.get("ad_id", ""))) or _demo_ad()
            status = self._send_json(
                seller_contact.get_seller_contact(ad, token))
        elif path == "/chat/notify":
            status = self._send_json(notifications.send_chat_notification(
                data.get("device_token", ""), data.get("sender_name", ""),
                data.get("preview", "")))
        elif path == "/admin/verify":
            status = self._send_json(
                auth.verify_admin_totp(str(data.get("code", ""))))
        elif path == "/captcha/verify":
            # Invisible captcha: shak ke nishan saath aate hain.
            # Shak na ho to user ko kuch nazar nahi aata.
            status = self._send_json(captcha.verify(
                data.get("token", ""),
                remote_ip=self.client_address[0],
                failed_attempts=int(data.get("failed_attempts", 0) or 0),
                requests_per_minute=int(
                    data.get("requests_per_minute", 0) or 0),
                bot_signal=bool(data.get("bot_signal", False))))
        elif path == "/social/connect":
            status = self._send_json(
                social_post.connect_url(data.get("platform", "")))
        elif path == "/social/post":
            status = self._send_json(social_post.post_ad(
                str(data.get("user_id", "")), data.get("platform", ""),
                data.get("poster_url", ""), data.get("caption", ""),
                data.get("ad_link", "")))
        elif path == "/backup/run":
            check = auth.verify_admin_totp(str(data.get("admin_code", "")))
            if not check["ok"]:
                status = self._send_json(check, 403)
            else:
                status = self._send_json(backup.run_backup())
        elif path == "/backup/list":
            check = auth.verify_admin_totp(str(data.get("admin_code", "")))
            if not check["ok"]:
                status = self._send_json(check, 403)
            else:
                status = self._send_json(
                    {"ok": True, "backups": backup.list_backups()})
        else:
            status = self._send_json(
                {"ok": False, "status": "not_found"}, 404)
        # Log mein sirf raasta aur natija — body, code, token kabhi nahi.
        server_log.log_event("request", method="POST", path=path,
                             status=status, request_id=request_id,
                             ms=int((time.time() - started) * 1000))

    def log_message(self, fmt, *args):
        pass  # apna log server_log mein jata hai, screen khamosh rakho


def main():
    store.put_ad(_demo_ad())
    server = ThreadingHTTPServer((config.HOST, config.PORT), Handler)
    server_log.log_event("server_started", host=config.HOST,
                         port=config.PORT)
    print(f"Trust Sell server chal raha hai: http://{config.HOST}:{config.PORT}/")
    print("Health check: /health — Band karne ke liye Ctrl+C")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("Server band ho gaya.")


if __name__ == "__main__":
    main()
