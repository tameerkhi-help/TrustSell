"""Rate limit — ek banda baar baar koshish na kar sake.

OTP, login aur payment par sab se sakht limit hai.
"""
from . import store

# (max request, window seconds)
LIMITS = {
    "otp_send": (3, 600),        # 10 minute mein 3 OTP (WhatsApp/SMS)
    "otp_email_send": (3, 600),  # 10 minute mein 3 email OTP
    "otp_verify": (5, 600),      # 10 minute mein 5 koshish
    "login": (10, 600),
    "payment": (10, 600),
    "social_post": (20, 3600),   # 1 ghante mein 20 post
    "general": (120, 60),
}


def allow(action, identity):
    """True = aage badho, False = ruk jao (limit poori)."""
    max_hits, window = LIMITS.get(action, LIMITS["general"])
    hits = store.rate_hits(f"{action}:{identity}", window)
    return hits <= max_hits


def peek(action, identity):
    """Ab tak kitni koshish hui — gine baghair dekho.

    Captcha ka shak isi se pata chalta hai: koshish zyada hon to
    invisible captcha dikhao, warna user ko tang mat karo.
    """
    _max_hits, window = LIMITS.get(action, LIMITS["general"])
    return store.rate_count(f"{action}:{identity}", window)
