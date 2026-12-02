"""Device emulation pass + deliverable screenshots.
Usage: devices.py <base> <shots_dir> <out_json>
Devices: iPhone SE, iPhone 15 Pro Max, Galaxy S24 (portrait + landscape), iPad (gen 11), iPad Pro 11,
13-inch laptop (1280x800), 27-inch monitor (2560x1440). WebKit for Apple devices, Chromium otherwise.
Also saves full-page screenshots of every page at mobile/tablet/laptop/desktop/wide.
"""
import json, re, sys, urllib.parse
from playwright.sync_api import sync_playwright

BASE, SHOTS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
CONSENT = "try{localStorage.setItem('dgs-consent-v1', JSON.stringify({analytics:false,chat:false,ts:1}))}catch(e){}"
CHECK = r"""() => {
  const over = document.documentElement.scrollWidth - innerWidth;
  const imgs = [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
  const vis = e => { const r = e.getBoundingClientRect(); return r.width && r.height; };
  const nav = document.querySelector('nav[aria-label=Main]'); const tog = document.querySelector('[aria-controls=mobile-menu]');
  const navMode = nav && getComputedStyle(nav).display !== 'none' ? 'desktop' : (tog && vis(tog) ? 'mobile' : 'none');
  const clipped = [...document.querySelectorAll('h1,h2,h3,p,a,button')].filter(e => vis(e) && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'visible').length;
  return {over, brokenImgs: imgs, navMode, clipped, fontsLoaded: document.fonts.status};
}"""

with sync_playwright() as p:
    wk = p.webkit.launch()
    cr = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    paths = [urllib.parse.urlparse(l).path for l in re.findall(r"<loc>([^<]+)</loc>", p.request.new_context().get(BASE + "/sitemap.xml").text())]
    D = p.devices
    devices = [
        ("iPhone SE", wk, D["iPhone SE (3rd gen)"]), ("iPhone 15 Pro Max", wk, D["iPhone 15 Pro Max"]),
        ("iPhone 15 Pro Max landscape", wk, D["iPhone 15 Pro Max landscape"]),
        ("Galaxy S24", cr, D["Galaxy S24"]), ("Galaxy S24 landscape", cr, D["Galaxy S24 landscape"]),
        ("iPad (gen 11)", wk, D["iPad (gen 11)"]), ("iPad (gen 11) landscape", wk, D["iPad (gen 11) landscape"]),
        ("iPad Pro 11", wk, D["iPad Pro 11"]),
        ("13-inch laptop 1280x800", cr, {"viewport": {"width": 1280, "height": 800}, "device_scale_factor": 2}),
        ("27-inch monitor 2560x1440", cr, {"viewport": {"width": 2560, "height": 1440}}),
    ]
    results = {}
    for name, br, desc in devices:
        ctx = br.new_context(**{k: v for k, v in desc.items() if k != "default_browser_type"})
        ctx.add_init_script(CONSENT)
        pg = ctx.new_page(); out = {}
        for path in paths:
            pg.goto(BASE + path, wait_until="networkidle")
            out[path] = pg.evaluate(CHECK)
        issues = {k: v for k, v in out.items() if v["over"] > 0 or v["brokenImgs"] or v["clipped"]}
        results[name] = {"viewport": desc.get("viewport"), "browser": br.browser_type.name, "nav": sorted(set(v["navMode"] for v in out.values())), "issues": issues}
        print(name, results[name]["viewport"], results[name]["nav"], "issues:", issues or "none", flush=True)
        ctx.close()
    # deliverable screenshots
    sizes = {"mobile-390": (390, 844, 2, True), "tablet-768": (768, 1024, 2, True), "laptop-1280": (1280, 800, 1, False), "desktop-1920": (1920, 1080, 1, False), "wide-2560": (2560, 1440, 1, False)}
    for label, (w, h, dpr, mob) in sizes.items():
        ctx = cr.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, has_touch=mob)
        ctx.add_init_script(CONSENT)
        pg = ctx.new_page()
        for path in paths:
            pg.goto(BASE + path, wait_until="networkidle"); pg.wait_for_timeout(200)
            n = re.sub(r"[^a-z0-9]+", "-", path.strip("/")) or "home"
            pg.screenshot(path=f"{SHOTS}/{n}__{label}.jpg", full_page=True, type="jpeg", quality=70)
        ctx.close()
        print("shots", label, flush=True)
    wk.close(); cr.close()
json.dump(results, open(OUT, "w"), indent=1)
