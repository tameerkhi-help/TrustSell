"""Seller number / exact pin — sirf login ke baad.

Guest ko sirf area dikhta hai. Number aur exact pin server se sirf
tab milta hai jab user login ho. Isi liye ye cheezein website ke
public data mein nahi honi chahiyein — server in ka darwaza hai.
"""
from . import auth


def get_seller_contact(ad, user_token):
    """ad: {seller_phone, exact_pin, area, ...}"""
    check = auth.check_user_token(user_token)
    if not check["ok"]:
        # Guest: sirf area, number/pin bilkul nahi.
        return {"ok": True, "guest": True,
                "area": ad.get("area", ""),
                "seller_phone": None, "exact_pin": None,
                "message": "Number dekhne ke liye login karo."}
    return {"ok": True, "guest": False,
            "area": ad.get("area", ""),
            "seller_phone": ad.get("seller_phone"),
            "exact_pin": ad.get("exact_pin")}
