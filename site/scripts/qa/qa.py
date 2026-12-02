"""Full QA sweep with Playwright. Usage: qa.py <base_url> <out_json> [browser]
Checks per page: HTTP status, console errors/warnings, page errors, horizontal overflow at
all widths, small touch targets, axe-core WCAG 2.2 AA violations, heading structure, image alt,
SEO tags, internal links and in-page anchors.
"""
import json, re, sys, urllib.parse, xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright

BASE, OUT = sys.argv[1], sys.argv[2]
BROWSER = sys.argv[3] if len(sys.argv) > 3 else "chromium"
AXE = open("/home/claude/duanamize-rebuild/site/node_modules/axe-core/axe.min.js").read()
WIDTHS = [320, 375, 414, 640, 768, 1024, 1280, 1440, 1920, 2560]
CONSENT = "try{localStorage.setItem('dgs-consent-v1', JSON.stringify({analytics:false,chat:false,ts:1}))}catch(e){}"


def pages_from_sitemap(pg):
    xml = pg.request.get(BASE + "/sitemap.xml").text()
    locs = re.findall(r"<loc>([^<]+)</loc>", xml)
    return [urllib.parse.urlparse(l).path for l in locs] + ["/this-page-does-not-exist/"]


def main():
    res = {"browser": BROWSER, "pages": {}, "links": {}}
    with sync_playwright() as p:
        launcher = getattr(p, BROWSER)
        kw = {"executable_path": "/usr/bin/google-chrome", "args": ["--no-sandbox"]} if BROWSER == "chromium" else {}
        b = launcher.launch(headless=True, **kw)
        ctx = b.new_context(viewport={"width": 1440, "height": 900})
        ctx.add_init_script(CONSENT)
        pg = ctx.new_page()
        paths = pages_from_sitemap(pg)
        all_links = set()
        for path in paths:
            r = {"console": [], "pageerrors": [], "overflow": {}, "small_targets": {}, "axe": [], "issues": []}
            pg.on("console", lambda m, r=r: r["console"].append(f"{m.type}: {m.text[:200]}") if m.type in ("error", "warning") else None)
            pg.on("pageerror", lambda e, r=r: r["pageerrors"].append(str(e)[:200]))
            resp = pg.goto(BASE + path, wait_until="networkidle")
            r["status"] = resp.status if resp else None
            info = pg.evaluate(r"""() => {
              const q = s => [...document.querySelectorAll(s)];
              const meta = n => (document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)||{}).content || null;
              const hs = q('h1,h2,h3,h4,h5,h6').filter(h => h.offsetParent !== null || h.closest('[role=tabpanel]')).map(h => +h.tagName[1]);
              let skips = []; for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i-1] > 1) skips.push(`h${hs[i-1]}->h${hs[i]}`);
              let ld = []; for (const s of q('script[type="application/ld+json"]')) { try { const j = JSON.parse(s.textContent); ld.push(j['@type'] || 'graph'); } catch(e) { ld.push('INVALID'); } }
              return {
                title: document.title, description: meta('description'), canonical: (document.querySelector('link[rel=canonical]')||{}).href || null,
                ogTitle: meta('og:title'), ogImage: meta('og:image'), ogUrl: meta('og:url'), twitter: meta('twitter:card'), robots: meta('robots'),
                h1: q('h1').length, headingSkips: skips, lang: document.documentElement.lang, jsonld: ld,
                imgsNoAlt: q('img').filter(i => !i.hasAttribute('alt')).map(i => i.src),
                links: q('a[href]').map(a => a.getAttribute('href')),
                ids: q('[id]').map(e => e.id),
                gaps: (document.body.innerText.match(/\[CONTENT NEEDED[^\]]*\]/g) || []),
              };
            }""")
            r.update({k: v for k, v in info.items() if k not in ("links", "ids")})
            for l in info["links"]:
                if l.startswith("#"):
                    if l[1:] and l[1:] not in info["ids"]:
                        r["issues"].append(f"broken in-page anchor {l}")
                elif l.startswith("/"):
                    all_links.add(l.split("#")[0] or "/")
                    frag = l.split("#")[1] if "#" in l else None
                    if frag:
                        res["links"].setdefault("anchors", []).append([l, path])
                else:
                    res["links"].setdefault("external", []).append(l)
            # axe at desktop
            pg.evaluate(AXE)
            ax = pg.evaluate("""async () => { const r = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}); return r.violations.map(v => ({id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0,3).map(n => n.target.join(' '))})); }""")
            r["axe"] = ax
            # responsive sweep
            for w in WIDTHS:
                pg.set_viewport_size({"width": w, "height": 900 if w >= 768 else 800})
                pg.wait_for_timeout(150)
                o = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                if o > 0:
                    culprits = pg.evaluate("() => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('[role=tablist],[aria-roledescription=carousel],.overflow-x-auto')).slice(0,5).map(e => e.tagName + '.' + String(e.className).slice(0,60))")
                    r["overflow"][w] = {"px": o, "culprits": culprits}
                if w <= 1024:
                    small = pg.evaluate("""() => [...document.querySelectorAll('a,button,input,select,textarea,[role=tab]')].filter(e => {
                        const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
                        if (getComputedStyle(e).visibility === 'hidden' || e.classList.contains('sr-only')) return false;
                        if (e.type === 'checkbox' && e.closest('label')) { const l = e.closest('label').getBoundingClientRect(); return l.height < 24; }
                        const inline = e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.closest('p,li,span');
                        return !inline && (r.height < 24 || r.width < 24);
                      }).slice(0,6).map(e => (e.tagName + ' ' + (e.innerText||e.getAttribute('aria-label')||e.name||'').trim().slice(0,30) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)))""")
                    if small:
                        r["small_targets"][w] = small
            pg.set_viewport_size({"width": 1440, "height": 900})
            res["pages"][path] = r
            pg.remove_listener("console", pg.listeners("console")[0]) if hasattr(pg, "listeners") else None
            print(f"{path}: status {r['status']} axe {len(ax)} overflow {list(r['overflow'])} small {list(r['small_targets'])} console {len(r['console'])}", flush=True)
            pg.close(); pg = ctx.new_page()
        # link check
        for l in sorted(all_links):
            resp = pg.request.get(BASE + l)
            res["links"].setdefault("internal", {})[l] = resp.status
        b.close()
    json.dump(res, open(OUT, "w"), indent=1)


if __name__ == "__main__":
    main()
