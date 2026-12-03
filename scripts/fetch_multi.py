import os, time
from playwright.sync_api import sync_playwright
urls = [u.strip() for u in os.environ.get("URLS","").splitlines() if u.strip()]
prefix = os.environ.get("PREFIX","m")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
os.makedirs("data", exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox","--disable-blink-features=AutomationControlled","--disable-dev-shm-usage"])
    ctx = b.new_context(user_agent=UA, viewport={"width":1280,"height":900}, locale="en-US", timezone_id="America/New_York")
    ctx.add_init_script("""
        Object.defineProperty(navigator,'webdriver',{get:()=>undefined});
        window.chrome={runtime:{}};
        Object.defineProperty(navigator,'languages',{get:()=>['en-US','en']});
    """)
    pg = ctx.new_page()
    for i,u in enumerate(urls):
        try:
            r = pg.goto(u, wait_until="domcontentloaded", timeout=90000)
            st = r.status if r else None
            for _ in range(4):
                time.sleep(4)
                c = pg.content().lower()
                if "just a moment" not in c and "access denied" not in c:
                    break
            txt = pg.inner_text("body")
            open(f"data/{prefix}_{i}_text.txt","w",encoding="utf-8").write(f"URL: {u}\nSTATUS: {st}\n\n"+txt)
            print(i, st, u, len(txt))
        except Exception as e:
            print(i,"ERR",u,e)
    b.close()
