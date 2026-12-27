"""Social account jod kar direct post — sirf 4 platform.

Facebook, Instagram, TikTok, YouTube. WhatsApp is plan mein NAHI hai.

Tareeqa (Shopify wala):
1. Seller ek dafa apna account jodta hai aur sirf post karne ki
   ijazat deta hai. Us ka password hamare paas kabhi nahi aata.
2. Server usi ijazat (token) se poster + ad link seedha post karta hai.
3. Seller kabhi bhi ijazat band kar sakta hai, token foran hat jata hai.
4. Jo account na jode, wo poster download karke khud laga sakta hai —
   dono raaste rahenge.

Har platform ki app approval aur keys company ke baad milengi.
Tab tak har hissa saaf not_configured kehta hai.
"""
from . import config, rate_limit, store

PLATFORMS = ("facebook", "instagram", "tiktok", "youtube")

_KEY_CHECK = {
    "facebook": "FACEBOOK_APP_SECRET",
    "instagram": "INSTAGRAM_APP_SECRET",
    "tiktok": "TIKTOK_CLIENT_SECRET",
    "youtube": "YOUTUBE_CLIENT_SECRET",
}


def connect_url(platform):
    """Seller ko ijazat wale page par bhejne ka link (keys ke baad asal)."""
    if platform not in PLATFORMS:
        return {"ok": False, "status": "unknown_platform",
                "message": "Sirf Facebook, Instagram, TikTok, YouTube hain."}
    if not config.configured(_KEY_CHECK[platform]):
        return {"ok": False, "status": "not_configured",
                "message": f"{platform} ki app key abhi nahi lagi (company ke baad)."}
    return {"ok": True, "status": "ready",
            "message": "Ijazat wala page app approval ke baad khulega."}


def save_connection(user_id, platform, token_record):
    """Ijazat milne par sirf token save hota hai, password kabhi nahi."""
    if platform not in PLATFORMS:
        return {"ok": False, "status": "unknown_platform"}
    store.save_social_token(user_id, platform, token_record)
    return {"ok": True, "status": "connected", "platform": platform}


def disconnect(user_id, platform):
    store.remove_social_token(user_id, platform)
    return {"ok": True, "status": "disconnected", "platform": platform}


def post_ad(user_id, platform, poster_url, caption, ad_link):
    """Poster + link seedha seller ke account par post karo."""
    if platform not in PLATFORMS:
        return {"ok": False, "status": "unknown_platform",
                "message": "Sirf Facebook, Instagram, TikTok, YouTube hain."}
    if not rate_limit.allow("social_post", user_id):
        return {"ok": False, "status": "rate_limited",
                "message": "Bohat zyada post ho gayi hain, thodi der rukho."}
    if not config.configured(_KEY_CHECK[platform]):
        return {"ok": False, "status": "not_configured",
                "message": f"{platform} ki app key abhi nahi lagi (company ke baad)."}
    token = store.get_social_token(user_id, platform)
    if not token:
        return {"ok": False, "status": "not_connected",
                "message": f"Pehle apna {platform} account jodo."}
    # Asal platform API call app approval ke baad yahan lagegi.
    return {"ok": False, "status": "api_pending",
            "message": "Platform app approval milne par asal post lagegi."}
