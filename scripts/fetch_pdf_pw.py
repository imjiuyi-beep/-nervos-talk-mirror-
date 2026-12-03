import sys, time
from playwright.sync_api import sync_playwright
url = sys.argv[1]; out = sys.argv[2]
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox","--disable-blink-features=AutomationControlled"])
    ctx = b.new_context(user_agent=UA, viewport={"width":1366,"height":900}, locale="en-US")
    page = ctx.new_page()
    try:
        page.goto("https://www.defense.gov/", wait_until="domcontentloaded", timeout=60000)
        page.wait_for_timeout(4000)
    except Exception as e:
        print("warmup fail", e)
    try:
        resp = page.goto(url, wait_until="load", timeout=90000)
        print("status", resp.status if resp else None, (resp.headers.get("content-type") if resp else None))
        body = resp.body() if resp else b""
        print("len", len(body), body[:8])
        open(out,"wb").write(body)
    except Exception as e:
        print("ERR", e)
    b.close()
