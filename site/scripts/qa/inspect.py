"""Inspect rendered pages with system Chrome via Playwright.

Usage: python3 -I inspect.py <out_dir> <crawl|list> <url> [more urls...]
  crawl: start at url, follow same-origin links (incl. SPA routes) up to MAX pages
  list : inspect exactly the given urls
Writes <out_dir>/pages/<slug>.json, screenshots in <out_dir>/shots/.
"""
import json, os, re, sys, time, urllib.parse
from playwright.sync_api import sync_playwright

MAX = int(os.environ.get("MAX_PAGES", "60"))
CHROME = "/usr/bin/google-chrome"

EXTRACT_JS = r"""
() => {
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const txt = el => (el.innerText || '').replace(/\s+/g, ' ').trim();
  const out = {};
  out.title = document.title;
  out.lang = document.documentElement.lang;
  out.meta = [...document.querySelectorAll('meta')].map(m => ({name: m.getAttribute('name') || m.getAttribute('property'), content: m.getAttribute('content')})).filter(m => m.name);
  out.canonical = (document.querySelector('link[rel=canonical]') || {}).href || null;
  out.jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent.slice(0, 4000));
  out.headings = [...document.querySelectorAll('h1,h2,h3,h4')].filter(vis).map(h => ({tag: h.tagName, text: txt(h).slice(0, 200)}));
  out.links = [...document.querySelectorAll('a[href]')].map(a => ({href: a.href, text: txt(a).slice(0, 120), inNav: !!a.closest('nav,header'), inFooter: !!a.closest('footer')}));
  out.buttons = [...document.querySelectorAll('button, a[role=button], input[type=submit]')].filter(vis).map(b => txt(b).slice(0, 80)).filter(Boolean).slice(0, 80);
  out.forms = [...document.querySelectorAll('form')].map(f => ({action: f.action, method: f.method, fields: [...f.querySelectorAll('input,select,textarea')].map(i => ({tag: i.tagName, type: i.type, name: i.name, placeholder: i.placeholder, required: i.required}))}));
  out.scripts = [...document.querySelectorAll('script[src]')].map(s => s.src);
  out.stylesheets = [...document.querySelectorAll('link[rel=stylesheet]')].map(s => s.href);
  out.iframes = [...document.querySelectorAll('iframe')].map(f => f.src);
  out.images = [...document.querySelectorAll('img')].slice(0, 120).map(i => ({src: i.currentSrc || i.src, alt: i.alt, w: i.naturalWidth, h: i.naturalHeight, loading: i.loading, srcset: !!i.srcset}));
  // landmark / section skeleton
  const root = document.querySelector('main') || document.body;
  const secs = [];
  const walk = (el, depth) => {
    for (const c of el.children) {
      if (!vis(c)) continue;
      const r = c.getBoundingClientRect();
      if (r.height < 40) continue;
      const s = getComputedStyle(c);
      secs.push({depth, tag: c.tagName, cls: (c.className && c.className.baseVal === undefined ? c.className : '').toString().slice(0, 120),
        id: c.id, y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width),
        bg: s.backgroundColor, bgImg: s.backgroundImage !== 'none', display: s.display, gridCols: s.gridTemplateColumns,
        headings: [...c.querySelectorAll('h1,h2,h3')].slice(0, 6).map(txt).map(t => t.slice(0, 90)),
        text: txt(c).slice(0, 300)});
      if (depth < 1 && (c.children.length === 1 || r.height > 2500)) walk(c, depth + 1);
    }
  };
  walk(root, 0);
  out.sections = secs.slice(0, 80);
  out.header = (() => { const h = document.querySelector('header'); if (!h) return null; const s = getComputedStyle(h);
    return {position: s.position, height: Math.round(h.getBoundingClientRect().height), bg: s.backgroundColor, text: txt(h).slice(0, 600)}; })();
  out.footer = (() => { const f = document.querySelector('footer'); return f ? txt(f).slice(0, 2500) : null; })();
  // computed style census
  const census = {font: {}, size: {}, weight: {}, lh: {}, color: {}, bg: {}, radius: {}, shadow: {}, pad: {}, gap: {}, border: {}, transition: {}};
  const inc = (k, v) => { if (!v) return; census[k][v] = (census[k][v] || 0) + 1; };
  const els = [...document.querySelectorAll('body *')].filter(vis).slice(0, 6000);
  for (const el of els) {
    const s = getComputedStyle(el);
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText) { inc('font', s.fontFamily); inc('size', s.fontSize + '|' + el.tagName); inc('weight', s.fontWeight); inc('lh', s.fontSize + '/' + s.lineHeight); inc('color', s.color); }
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') inc('bg', s.backgroundColor);
    if (s.borderRadius !== '0px') inc('radius', s.borderRadius);
    if (s.boxShadow !== 'none') inc('shadow', s.boxShadow);
    if (s.paddingTop !== '0px') inc('pad', s.paddingTop + ' ' + s.paddingRight);
    if (s.gap && s.gap !== 'normal') inc('gap', s.gap);
    if (s.borderTopWidth !== '0px' && s.borderTopStyle !== 'none') inc('border', s.borderTopWidth + ' ' + s.borderTopColor);
    if (s.transitionDuration !== '0s') inc('transition', s.transitionProperty.slice(0, 40) + ' ' + s.transitionDuration + ' ' + s.transitionTimingFunction);
  }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  out.styles = Object.fromEntries(Object.entries(census).map(([k, v]) => [k, top(v, 25)]));
  // buttons styling sample
  out.buttonStyles = [...document.querySelectorAll('a,button')].filter(vis).filter(b => { const s = getComputedStyle(b); return s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.borderTopStyle !== 'none'; })
    .slice(0, 12).map(b => { const s = getComputedStyle(b); return {text: txt(b).slice(0, 40), bg: s.backgroundColor, color: s.color, radius: s.borderRadius, pad: s.padding, font: s.fontSize + ' ' + s.fontWeight, border: s.border, h: Math.round(b.getBoundingClientRect().height)}; });
  out.cssVars = (() => { const r = getComputedStyle(document.documentElement); const vars = {};
    for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      for (const ru of rules) { if (ru.selectorText === ':root' && ru.style) for (const p of ru.style) if (p.startsWith('--')) vars[p] = r.getPropertyValue(p).trim(); } }
    return Object.fromEntries(Object.entries(vars).slice(0, 300)); })();
  out.mediaQueries = (() => { const mq = {}; for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      for (const ru of rules) if (ru.media) mq[ru.media.mediaText] = (mq[ru.media.mediaText] || 0) + 1; }
    return Object.entries(mq).sort((a, b) => b[1] - a[1]).slice(0, 30); })();
  out.sticky = [...document.querySelectorAll('body *')].filter(e => ['sticky', 'fixed'].includes(getComputedStyle(e).position) && vis(e)).slice(0, 10).map(e => ({tag: e.tagName, cls: String(e.className).slice(0, 80), pos: getComputedStyle(e).position, text: txt(e).slice(0, 80)}));
  out.bodyText = txt(document.body).slice(0, 60000);
  out.docHeight = document.documentElement.scrollHeight;
  out.globals = ['__NEXT_DATA__', '__NUXT__', 'React', 'angular', 'Vue', 'jQuery', 'dataLayer', 'gtag', 'ga', 'OneTrust', 'Optanon', 'analytics', 'Intercom', 'drift', 'hj', 'webpackChunk_N_E', '__remixContext', '__GATSBY'].filter(g => window[g] !== undefined);
  out.generator = [...document.querySelectorAll('meta[name=generator]')].map(m => m.content);
  out.rootIds = [...document.body.children].map(c => c.id || c.tagName).slice(0, 15);
  return out;
}
"""


def slug(url):
    p = urllib.parse.urlparse(url)
    s = (p.netloc + p.path + ("_" + p.query if p.query else "") + ("_" + p.fragment if p.fragment else "")).strip("/")
    return re.sub(r"[^A-Za-z0-9]+", "_", s)[:120] or "root"


def scroll(page):
    h = page.evaluate("document.documentElement.scrollHeight")
    y = 0
    while y < min(h, 30000):
        y += 700
        page.evaluate(f"window.scrollTo(0,{y})")
        time.sleep(0.15)
        h = page.evaluate("document.documentElement.scrollHeight")
    page.evaluate("window.scrollTo(0,0)")
    time.sleep(0.5)


def inspect(ctx, mctx, url, out):
    page = ctx.new_page()
    net = []
    page.on("request", lambda r: net.append({"url": r.url[:300], "type": r.resource_type, "method": r.method}))
    cons = []
    page.on("console", lambda m: cons.append({"type": m.type, "text": m.text[:300]}))
    t0 = time.time()
    resp = page.goto(url, wait_until="domcontentloaded", timeout=60000)
    try:
        page.wait_for_load_state("networkidle", timeout=15000)
    except Exception:
        pass
    load_s = round(time.time() - t0, 2)
    scroll(page)
    data = page.evaluate(EXTRACT_JS)
    data["url"] = url
    data["final_url"] = page.url
    data["status"] = resp.status if resp else None
    data["response_headers"] = dict(resp.headers) if resp else {}
    data["load_seconds"] = load_s
    data["network"] = net
    data["console"] = cons
    s = slug(page.url)
    os.makedirs(f"{out}/shots", exist_ok=True)
    page.screenshot(path=f"{out}/shots/{s}_1440.png", full_page=True)
    page.screenshot(path=f"{out}/shots/{s}_1440_fold.png")
    page.close()
    mp = mctx.new_page()
    try:
        mp.goto(url, wait_until="domcontentloaded", timeout=60000)
        try:
            mp.wait_for_load_state("networkidle", timeout=10000)
        except Exception:
            pass
        scroll(mp)
        mp.screenshot(path=f"{out}/shots/{s}_390.png", full_page=True)
        data["mobile_overflow_px"] = mp.evaluate("document.documentElement.scrollWidth - innerWidth")
    finally:
        mp.close()
    os.makedirs(f"{out}/pages", exist_ok=True)
    json.dump(data, open(f"{out}/pages/{s}.json", "w"), indent=1)
    return data


def main():
    out, mode, urls = sys.argv[1], sys.argv[2], sys.argv[3:]
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, headless=True, args=["--no-sandbox"])
        ctx = b.new_context(viewport={"width": 1440, "height": 900}, user_agent=None)
        mctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        seen, queue, done = set(), list(urls), []
        origin = urllib.parse.urlparse(urls[0]).netloc
        while queue and len(done) < MAX:
            u = queue.pop(0)
            key = u.rstrip("/")
            if key in seen:
                continue
            seen.add(key)
            try:
                d = inspect(ctx, mctx, u, out)
            except Exception as e:
                print("FAIL", u, e, flush=True)
                continue
            done.append(u)
            print("OK", d["status"], u, "->", d["final_url"], len(d["bodyText"]), flush=True)
            if mode == "crawl":
                for l in d["links"]:
                    h = l["href"].split("#")[0] if "#/" not in l["href"] else l["href"]
                    pu = urllib.parse.urlparse(h)
                    if pu.netloc == origin and not re.search(r"\.(pdf|png|jpe?g|svg|zip|docx?)$", pu.path, re.I):
                        if h.split("?")[0].rstrip("/") not in seen:
                            queue.append(h)
        b.close()
    json.dump(done, open(f"{out}/crawled.json", "w"), indent=1)


if __name__ == "__main__":
    main()
