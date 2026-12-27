"""Chat notification — site band ho tab bhi message ki khabar.

Firebase Cloud Messaging (FCM) se jayegi. Key Blaze plan ke baad
lagegi; tab tak saaf not_configured.
"""
import json
import urllib.request

from . import config

FCM_URL = "https://fcm.googleapis.com/fcm/send"


def send_chat_notification(device_token, sender_name, preview):
    if not config.FCM_SERVER_KEY:
        return {"ok": False, "status": "not_configured",
                "message": "FCM key abhi nahi lagi (Blaze ke baad)."}
    if not device_token:
        return {"ok": False, "status": "no_device",
                "message": "User ka device token nahi hai."}
    payload = json.dumps({
        "to": device_token,
        "notification": {
            "title": f"{sender_name} — Trust Sell",
            "body": preview[:120],
        },
        "data": {"type": "chat"},
    }).encode()
    req = urllib.request.Request(FCM_URL, data=payload, headers={
        "Authorization": f"key={config.FCM_SERVER_KEY}",
        "Content-Type": "application/json",
    })
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return {"ok": resp.status == 200, "status": "sent"}
    except Exception as exc:
        return {"ok": False, "status": "send_failed", "message": str(exc)}
