"""Trust Sell Python Server — config.

Saari secret keys environment variable se aati hain, code mein kabhi nahi.
Abhi keys khaali hain (company registration + card ke baad bhari jayengi).
Jis hisse ki key khaali ho, wo hissa saaf "not_configured" jawab deta hai —
jhooti kamyabi nahi dikhata.
"""
import os


def _get(name, default=""):
    return os.environ.get(name, default).strip()


# --- Server ---
HOST = _get("TS_HOST", "127.0.0.1")
PORT = int(_get("TS_PORT", "8787"))
SITE_URL = _get("TS_SITE_URL", "https://tameerkhi-help.github.io/TrustSell")

# --- OTP: WhatsApp + SMS + Email (company number/domain ke baad) ---
WHATSAPP_OTP_TOKEN = _get("TS_WHATSAPP_OTP_TOKEN")      # Meta WhatsApp Cloud API token
WHATSAPP_PHONE_ID = _get("TS_WHATSAPP_PHONE_ID")        # company number ki phone-id
WHATSAPP_OTP_TEMPLATE = _get("TS_WHATSAPP_OTP_TEMPLATE", "trustsell_otp")
SMS_API_KEY = _get("TS_SMS_API_KEY")                    # SMS provider (masalan SendPK) key
SMS_API_URL = _get("TS_SMS_API_URL")                    # provider endpoint, account ke baad
SMS_SENDER = _get("TS_SMS_SENDER", "8584")              # shared short code
EMAIL_OTP_API_KEY = _get("TS_EMAIL_OTP_API_KEY")        # email provider (masalan Resend) key
EMAIL_API_URL = _get("TS_EMAIL_API_URL", "https://api.resend.com/emails")
EMAIL_FROM = _get("TS_EMAIL_FROM", "Trust Sell <noreply@trustsell.pk>")

# --- Payment: Easypaisa / JazzCash / Card (merchant account ke baad) ---
# Bank/merchant account bante hi ye keys .env mein bharni hain, naya code nahi.
EASYPAISA_STORE_ID = _get("TS_EASYPAISA_STORE_ID")
EASYPAISA_HASH_KEY = _get("TS_EASYPAISA_HASH_KEY")
EASYPAISA_WEBHOOK_SECRET = _get("TS_EASYPAISA_WEBHOOK_SECRET")
JAZZCASH_MERCHANT_ID = _get("TS_JAZZCASH_MERCHANT_ID")
JAZZCASH_INTEGRITY_SALT = _get("TS_JAZZCASH_INTEGRITY_SALT")
JAZZCASH_WEBHOOK_SECRET = _get("TS_JAZZCASH_WEBHOOK_SECRET")
CARD_GATEWAY_KEY = _get("TS_CARD_GATEWAY_KEY")          # card gateway secret key
CARD_WEBHOOK_SECRET = _get("TS_CARD_WEBHOOK_SECRET")

# --- Chat notification: Firebase Cloud Messaging (Blaze ke baad) ---
FCM_SERVER_KEY = _get("TS_FCM_SERVER_KEY")

# --- Captcha: invisible, sirf shak par (launch par) ---
# Aam user ko kuch nazar nahi aayega. "You are not a robot" wala check
# sirf tab hoga jab shak ho: baar baar galat koshish, bohat tez request.
CAPTCHA_SECRET = _get("TS_CAPTCHA_SECRET")              # Turnstile / reCAPTCHA secret
CAPTCHA_SITE_KEY = _get("TS_CAPTCHA_SITE_KEY")          # public key, website par lagegi

# --- Social direct post: sirf 4 platform, WhatsApp NAHI ---
FACEBOOK_APP_ID = _get("TS_FACEBOOK_APP_ID")
FACEBOOK_APP_SECRET = _get("TS_FACEBOOK_APP_SECRET")
INSTAGRAM_APP_ID = _get("TS_INSTAGRAM_APP_ID")
INSTAGRAM_APP_SECRET = _get("TS_INSTAGRAM_APP_SECRET")
TIKTOK_CLIENT_KEY = _get("TS_TIKTOK_CLIENT_KEY")
TIKTOK_CLIENT_SECRET = _get("TS_TIKTOK_CLIENT_SECRET")
YOUTUBE_CLIENT_ID = _get("TS_YOUTUBE_CLIENT_ID")
YOUTUBE_CLIENT_SECRET = _get("TS_YOUTUBE_CLIENT_SECRET")

# --- Admin do-step (TOTP) ---
ADMIN_TOTP_SECRET = _get("TS_ADMIN_TOTP_SECRET")        # base32 secret, sirf Ahmed ke paas

# --- Backup + Log ---
BACKUP_DIR = _get("TS_BACKUP_DIR", "backups")
BACKUP_KEEP = int(_get("TS_BACKUP_KEEP", "14"))         # aakhri 14 backup rakho
LOG_FILE = _get("TS_LOG_FILE", "logs/server.log")


def configured(name):
    """Koi key bhari hui hai ya nahi — sach wala jawab."""
    return bool(globals().get(name, ""))


def status():
    """Har hisse ki asal haalat: tayyar code hai, key hai ya nahi."""
    return {
        "otp_whatsapp": bool(WHATSAPP_OTP_TOKEN and WHATSAPP_PHONE_ID),
        "otp_sms": bool(SMS_API_KEY and SMS_API_URL),
        "otp_email": configured("EMAIL_OTP_API_KEY"),
        "payment_easypaisa": configured("EASYPAISA_HASH_KEY"),
        "payment_jazzcash": configured("JAZZCASH_INTEGRITY_SALT"),
        "payment_card": configured("CARD_GATEWAY_KEY"),
        "chat_notification_fcm": configured("FCM_SERVER_KEY"),
        "captcha": configured("CAPTCHA_SECRET"),
        "social_facebook": configured("FACEBOOK_APP_SECRET"),
        "social_instagram": configured("INSTAGRAM_APP_SECRET"),
        "social_tiktok": configured("TIKTOK_CLIENT_SECRET"),
        "social_youtube": configured("YOUTUBE_CLIENT_SECRET"),
        "admin_two_step": configured("ADMIN_TOTP_SECRET"),
    }
