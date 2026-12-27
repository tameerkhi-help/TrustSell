"""Chhota in-memory store — abhi ke liye.

Asal launch par ye Firestore se judega (website wahi Firebase use karti hai).
Abhi OTP, rate limit aur test data yahin rehta hai taake server bina
database ke chal kar dikh sake.
"""
import threading
import time

_lock = threading.Lock()
_otp = {}          # phone -> {code_hash, expires_at, attempts}
_rate = {}         # key -> [timestamps]
_social_tokens = {}  # (user_id, platform) -> token record (kabhi password nahi)
_ads = {}          # ad_id -> ad dict (share page ke liye, asal mein Firestore se aayega)


def save_otp(phone, code_hash, ttl_seconds=600):
    with _lock:
        _otp[phone] = {
            "code_hash": code_hash,
            "expires_at": time.time() + ttl_seconds,
            "attempts": 0,
        }


def get_otp(phone):
    with _lock:
        rec = _otp.get(phone)
        return dict(rec) if rec else None


def bump_otp_attempt(phone):
    with _lock:
        if phone in _otp:
            _otp[phone]["attempts"] += 1
            return _otp[phone]["attempts"]
        return 0


def clear_otp(phone):
    with _lock:
        _otp.pop(phone, None)


def rate_hits(key, window_seconds):
    """Window ke andar kitni request aayi hain, aur nayi request gin lo."""
    now = time.time()
    with _lock:
        hits = [t for t in _rate.get(key, []) if now - t < window_seconds]
        hits.append(now)
        _rate[key] = hits
        return len(hits)


def rate_count(key, window_seconds):
    """Sirf ginti dekho, nayi request mat gino (shak check karne ke liye)."""
    now = time.time()
    with _lock:
        return len([t for t in _rate.get(key, [])
                    if now - t < window_seconds])


def counts():
    """Health check ke liye ginti — koi secret, koi number nahi."""
    with _lock:
        return {
            "ads": len(_ads),
            "otp_pending": len(_otp),
            "social_connections": len(_social_tokens),
        }


def save_social_token(user_id, platform, token_record):
    # Sirf ijazat wala token save hota hai. User ka password kabhi nahi aata,
    # kabhi save nahi hota. User kabhi bhi ijazat band kar sakta hai.
    with _lock:
        _social_tokens[(user_id, platform)] = token_record


def get_social_token(user_id, platform):
    with _lock:
        rec = _social_tokens.get((user_id, platform))
        return dict(rec) if rec else None


def remove_social_token(user_id, platform):
    with _lock:
        _social_tokens.pop((user_id, platform), None)


def put_ad(ad):
    with _lock:
        _ads[str(ad["id"])] = dict(ad)


def get_ad(ad_id):
    with _lock:
        ad = _ads.get(str(ad_id))
        return dict(ad) if ad else None


def snapshot():
    """Backup ke liye halki si copy (secret token backup mein nahi jata)."""
    with _lock:
        return {
            "ads": {k: dict(v) for k, v in _ads.items()},
            "social_connections": [
                {"user_id": u, "platform": p}
                for (u, p) in _social_tokens.keys()
            ],
            "taken_at": time.time(),
        }
