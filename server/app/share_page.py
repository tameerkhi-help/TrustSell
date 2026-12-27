"""Har ad ka alag share page — Facebook/WhatsApp par ad ki apni tasveer.

Abhi website hash link (#/ad/...) par hai, is liye share preview mein
sirf home wali picture aati hai. Server har ad ke liye alag page
banata hai jis mein usi ad ki tasveer, title aur price og tags mein
hoti hai. Insaan khole to asal ad par bhej deta hai, Facebook/WhatsApp
parhe to ad wali picture dikhti hai.
"""
import html

from . import config


def ad_share_html(ad):
    title = html.escape(str(ad.get("title", "Trust Sell ad")))
    price = html.escape(str(ad.get("price_text", "")))
    area = html.escape(str(ad.get("area", "")))
    image = html.escape(str(ad.get("image_url", "")), quote=True)
    ad_url = f"{config.SITE_URL}/#/ad/{ad.get('id', '')}"
    desc = html.escape(f"{price} — {area} — Trust Sell par dekho")
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title} — Trust Sell</title>
<meta property="og:type" content="product">
<meta property="og:site_name" content="Trust Sell">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{image}">
<meta property="og:url" content="{html.escape(ad_url, quote=True)}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url={html.escape(ad_url, quote=True)}">
</head>
<body>
<p>{title} — {price}</p>
<p><a href="{html.escape(ad_url, quote=True)}">Trust Sell par ad dekho</a></p>
</body>
</html>"""
