"""Server ke test — chalao: python3 tests/test_server.py

Har test sach check karta hai: jo tayyar hai wo chale, jis ki key
nahi hai wo saaf not_configured kahe.
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app import (auth, backup, captcha, config, health, notifications,
                 otp, payments, rate_limit, seller_contact, server_log,
                 share_page, social_post, store)

passed = 0
failed = 0


def check(name, condition):
    global passed, failed
    if condition:
        passed += 1
        print(f"  THEEK  {name}")
    else:
        failed += 1
        print(f"  GALAT  {name}")


print("OTP:")
code = otp.generate("03001234567")
check("4-digit code banta hai", len(code) == 4 and code.isdigit())
check("galat code reject", otp.verify("03001234567", "9999" if code != "9999" else "0000")["ok"] is False)
check("sahi code verify", otp.verify("03001234567", code)["ok"] is True)
check("WhatsApp bhejna key baghair not_configured",
      otp.send_whatsapp("03001234567", "1234")["status"] == "not_configured")
check("SMS bhejna key baghair not_configured",
      otp.send_sms("03001234567", "1234")["status"] == "not_configured")
check("Email bhejna key baghair not_configured",
      otp.send_email("ahmed@example.com", "1234")["status"] == "not_configured")
email_code = otp.generate("Ahmed@Example.com")
check("email code verify hota hai",
      otp.verify("ahmed@example.com", email_code)["ok"] is True)
check("email channel request key baghair not_configured",
      otp.request_otp("test@example.com", "email")["status"] == "not_configured")
check("galat email reject",
      otp.request_otp("ye-email-nahi", "email")["status"] == "invalid_identity")
check("galat channel reject",
      otp.request_otp("03001234567", "kabootar")["status"] == "unknown_channel")

print("Rate limit:")
results = [rate_limit.allow("otp_send", "test-user") for _ in range(5)]
check("OTP limit 3 ke baad rukti hai", results[:3] == [True, True, True] and results[3] is False)

print("Admin do-step:")
check("secret baghair not_configured",
      auth.verify_admin_totp("123456")["status"] == "not_configured")
config.ADMIN_TOTP_SECRET = "JBSWY3DPEHPK3PXP"  # test secret, asal nahi
counter = int(time.time()) // 30
good = auth._totp_at(config.ADMIN_TOTP_SECRET, counter)
check("sahi do-step code verify", auth.verify_admin_totp(good)["ok"] is True)
check("galat do-step code reject",
      auth.verify_admin_totp("000000" if good != "000000" else "111111")["ok"] is False)
config.ADMIN_TOTP_SECRET = ""

print("Seller number sirf login baad:")
ad = {"area": "Lyari, Karachi", "seller_phone": "0300-1234567",
      "exact_pin": {"lat": 1, "lng": 2}}
guest = seller_contact.get_seller_contact(ad, "")
check("guest ko number nahi milta", guest["seller_phone"] is None and guest["area"])
check("guest ko pin nahi milta", guest["exact_pin"] is None)
member = seller_contact.get_seller_contact(ad, "test-token-123456")
check("login wale ko number milta hai", member["seller_phone"] == "0300-1234567")

print("Share page:")
html = share_page.ad_share_html({"id": "1000000001", "title": "LED TV",
                                 "price_text": "Rs 65,000", "area": "Lyari",
                                 "image_url": "https://example.com/tv.jpg"})
check("og tasveer ad wali hai", 'og:image" content="https://example.com/tv.jpg"' in html)
check("og title ad wala hai", "LED TV" in html)

print("Payment:")
check("Easypaisa key baghair not_configured",
      payments.check_payment("easypaisa", "o1", 250, {})["status"] == "not_configured")
check("JazzCash key baghair not_configured",
      payments.check_payment("jazzcash", "o2", 250, {})["status"] == "not_configured")
check("Card key baghair not_configured",
      payments.check_payment("card", "o3", 250, {})["status"] == "not_configured")
check("payment shuru key baghair not_configured",
      payments.start_payment("easypaisa", "o4", 250)["status"] == "not_configured")
check("webhook secret baghair not_configured",
      payments.verify_webhook("card", b"{}", "x")["status"] == "not_configured")
check("merchant status sach batata hai",
      payments.merchant_status()["easypaisa"] is False)

print("Social direct post (sirf 4 platform):")
check("WhatsApp is plan mein nahi",
      social_post.post_ad("u1", "whatsapp", "", "", "")["status"] == "unknown_platform")
for platform in ("facebook", "instagram", "tiktok", "youtube"):
    check(f"{platform} key baghair not_configured",
          social_post.post_ad("u1", platform, "", "", "")["status"] == "not_configured")
social_post.save_connection("u1", "facebook", {"token": "test"})
check("connection save hota hai",
      store.get_social_token("u1", "facebook") is not None)
social_post.disconnect("u1", "facebook")
check("ijazat band karne par token hat jata hai",
      store.get_social_token("u1", "facebook") is None)

print("Notification / Captcha / Backup / Log / Health:")
check("FCM key baghair not_configured",
      notifications.send_chat_notification("tok", "Ali", "salam")["status"] == "not_configured")
check("shak na ho to captcha tang nahi karta",
      captcha.verify()["status"] == "not_required"
      and captcha.verify()["captcha_required"] is False)
check("shak ho aur key na ho to not_configured",
      captcha.verify("tok", failed_attempts=5)["status"] == "not_configured")
check("shak ki had theek hai",
      captcha.assess_risk(failed_attempts=2) is False
      and captcha.assess_risk(failed_attempts=3) is True)
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
result = backup.run_backup()
check("backup file banti hai", result["ok"] and os.path.exists(result["path"]))
check("backup list milti hai", len(backup.list_backups()) >= 1)
record = server_log.log_event("test_event", otp_code="1234", channel="email")
check("log mein code chhup jata hai",
      record["otp_code"] == "[chhupaya gaya]" and record["channel"] == "email")
check("log file banti hai", os.path.exists(config.LOG_FILE))
haal = health.health()
check("health check ok hai", haal["ok"] is True and "keys_baaki" in haal)
check("health mein email OTP ki haalat hai",
      haal["keys_lagi_hain"]["otp_email"] is False)

print(f"\nNatija: {passed} theek, {failed} galat")
sys.exit(1 if failed else 0)
