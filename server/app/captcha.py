"""Captcha — "You are not a robot", lekin tang karne wala nahi.

Ahmed ka usool: zyada tang karenge to log bhag jayenge. Is liye
captcha INVISIBLE hai:

- Aam user ko kuch nazar nahi aata, koi checkbox nahi, koi tasveer
  chunna nahi. Kaam seedha ho jata hai.
- Sirf shak par check hota hai: baar baar galat koshish, bohat tez
  request, ya bot jaisi harkat. Tab bhi pehle invisible check,
  shak pakka ho tabhi user ko kuch dikhta hai.

Key (Turnstile/reCAPTCHA) launch par lagegi. Shak ho aur key na ho
to saaf not_configured jawab aata hai — jhooti kamyabi nahi.
Shak na ho to key ki zaroorat hi nahi, user aage badhta hai.
"""
import json
import urllib.parse
import urllib.request

from . import config, rate_limit

VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"

# Shak ki had — is se neeche user ko bilkul tang nahi karna.
MAX_FAILED_ATTEMPTS = 3     # 3 galat koshish ke baad shak
MAX_REQUESTS_PER_MINUTE = 30


def assess_risk(failed_attempts=0, requests_per_minute=0, bot_signal=False):
    """Shak hai ya nahi. True matlab ab captcha check karo."""
    return bool(
        bot_signal
        or failed_attempts >= MAX_FAILED_ATTEMPTS
        or requests_per_minute >= MAX_REQUESTS_PER_MINUTE
    )


def risk_for_identity(action, identity, failed_attempts=0):
    """Rate limit ki ginti se shak dekho (gine baghair)."""
    recent = rate_limit.peek(action, identity)
    return assess_risk(failed_attempts=failed_attempts,
                       requests_per_minute=recent)


def verify(token="", remote_ip="", failed_attempts=0,
           requests_per_minute=0, bot_signal=False):
    """Invisible captcha check.

    Shak nahi -> ok, captcha_required False, user ko kuch nazar nahi.
    Shak hai -> provider se token check; key na ho to not_configured.
    """
    if not assess_risk(failed_attempts, requests_per_minute, bot_signal):
        return {"ok": True, "status": "not_required",
                "captcha_required": False,
                "message": "Shak nahi, user ko tang nahi kiya."}
    if not config.CAPTCHA_SECRET:
        return {"ok": False, "status": "not_configured",
                "captcha_required": True,
                "message": "Captcha key abhi nahi lagi (launch par lagegi)."}
    if not token:
        return {"ok": False, "status": "missing_token",
                "captcha_required": True,
                "message": "Captcha token nahi aaya."}
    data = urllib.parse.urlencode({
        "secret": config.CAPTCHA_SECRET,
        "response": token,
        "remoteip": remote_ip,
    }).encode()
    try:
        with urllib.request.urlopen(VERIFY_URL, data=data, timeout=10) as resp:
            result = json.loads(resp.read().decode())
        ok = bool(result.get("success"))
        return {"ok": ok, "status": "checked", "captcha_required": True}
    except Exception as exc:  # network masla — jhooti kamyabi nahi
        return {"ok": False, "status": "verify_failed",
                "captcha_required": True, "message": str(exc)}
