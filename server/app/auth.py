"""Login pehchan + Admin do-step taala.

- User login: website Firebase se login karti hai, server usi pehchan
  ko check karke kaam karta hai (asal check Firebase token se hoga,
  Blaze/server lagne par). Abhi token ki shakal check hoti hai.
- Admin do-step: TOTP code (Google Authenticator jaisa), sirf Ahmed.
  Ye hissa abhi se asal chal raha hai, koi key nahi chahiye siwae
  Ahmed ke apne secret ke.
"""
import base64
import hashlib
import hmac
import struct
import time

from . import config


def check_user_token(token):
    """Login wala user hai ya nahi. Asal Firebase token verify server
    lagne par yahan aayega; abhi khaali token saaf reject hota hai."""
    if not token or len(token) < 10:
        return {"ok": False, "status": "not_logged_in",
                "message": "Pehle login karo."}
    return {"ok": True, "status": "token_present",
            "message": "Token mila. Asal Firebase verify launch par lagega."}


def _totp_at(secret_b32, counter):
    key = base64.b32decode(secret_b32.upper().replace(" ", ""))
    msg = struct.pack(">Q", counter)
    digest = hmac.new(key, msg, hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    code_int = struct.unpack(">I", digest[offset:offset + 4])[0] & 0x7FFFFFFF
    return f"{code_int % 1_000_000:06d}"


def verify_admin_totp(code):
    """Admin ka 6-digit do-step code check karo (30 second wala)."""
    if not config.ADMIN_TOTP_SECRET:
        return {"ok": False, "status": "not_configured",
                "message": "Admin do-step secret abhi set nahi hai."}
    counter = int(time.time()) // 30
    for drift in (-1, 0, 1):  # ghari ka chhota farq chalega
        if hmac.compare_digest(_totp_at(config.ADMIN_TOTP_SECRET, counter + drift),
                               str(code).strip()):
            return {"ok": True, "status": "verified"}
    return {"ok": False, "status": "wrong_code",
            "message": "Do-step code galat hai."}
