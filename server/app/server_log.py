"""Server log — kya hua, kab hua, kharabi kahan hai.

Har ahem waqia ek line mein JSON likha jata hai taake baad mein
parhna aur dhoondna asaan ho.

Usool: secret, token, password, OTP code log mein KABHI nahi jata.
Aisi field khud-ba-khud chhupa di jati hai.
"""
import json
import os
import threading
import time

from . import config

_lock = threading.Lock()
_SECRET_WORDS = ("secret", "token", "password", "otp", "code", "key",
                 "hash", "salt", "authorization")


def _clean(fields):
    saaf = {}
    for naam, value in fields.items():
        if any(word in naam.lower() for word in _SECRET_WORDS):
            saaf[naam] = "[chhupaya gaya]"
        else:
            saaf[naam] = value
    return saaf


def log_event(event, **fields):
    """Ek waqia log file mein likho. Log fail ho to server nahi rukta."""
    record = {"time": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
              "event": event}
    record.update(_clean(fields))
    line = json.dumps(record, ensure_ascii=False)
    try:
        folder = os.path.dirname(config.LOG_FILE)
        if folder:
            os.makedirs(folder, exist_ok=True)
        with _lock:
            with open(config.LOG_FILE, "a", encoding="utf-8") as fh:
                fh.write(line + "\n")
    except Exception:
        pass  # log na likha jaye to bhi user ka kaam nahi rukna chahiye
    return record
