"""Health check — server theek chal raha hai ya nahi, ek nazar mein.

/health kholo to asal haalat milti hai: kitni der se chal raha hai,
kis hisse ki key lagi hai, backup/log likhe ja sakte hain ya nahi.
Koi secret yahan nazar nahi aata, sirf haan/na.
"""
import os
import time

from . import config, store

_STARTED_AT = time.time()
VERSION = "2"


def _writable(path):
    """Folder maujood hai aur us mein likha ja sakta hai?"""
    try:
        os.makedirs(path, exist_ok=True)
        test_file = os.path.join(path, ".health-check")
        with open(test_file, "w", encoding="utf-8") as fh:
            fh.write("ok")
        os.remove(test_file)
        return True
    except Exception:
        return False


def health():
    keys = config.status()
    backup_ok = _writable(config.BACKUP_DIR)
    log_folder = os.path.dirname(config.LOG_FILE) or "."
    log_ok = _writable(log_folder)
    return {
        "ok": backup_ok and log_ok,
        "server": "Trust Sell Python Server",
        "version": VERSION,
        "uptime_seconds": int(time.time() - _STARTED_AT),
        "keys_lagi_hain": keys,
        "keys_baaki": [naam for naam, lagi in keys.items() if not lagi],
        "store": store.counts(),
        "backup_likh_sakta_hai": backup_ok,
        "log_likh_sakta_hai": log_ok,
        "note": "Key khaali matlab wo hissa company/card ke baad chalega.",
    }
