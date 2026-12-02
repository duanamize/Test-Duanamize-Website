"""Structured content extraction for content.json.
Usage: python3 -I extract_content.py <out.json> <tabs.json> <url>...
Each page -> sections (top-level <section> or major blocks) -> ordered blocks.
"""
import json, sys
from playwright.sync_api import sync_playwright

JS = r"""
() => {
  const clean = s => (s || '').replace(/\s+/g, ' ').trim();
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
  const root = document.querySelector('main') || document.querySelector('#root') || document.body;
  let secEls = [...root.querySelectorAll('section, footer, header, nav')].filter(e => !e.parentElement.closest('section, footer, header'));
  if (!secEls.length) secEls = [root];
  const sections = [];
  for (const sec of secEls) {
    if (!vis(sec)) continue;
    const blocks = [];
    const seen = new Set();
    const walker = document.createTreeWalker(sec, NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = walker.nextNode())) {
      if (!vis(n)) continue;
      if ([...seen].some(s => s.contains(n))) continue;
      const tag = n.tagName;
      let b = null;
      if (/^H[1-6]$/.test(tag)) b = {type: 'heading', level: +tag[1], text: clean(n.innerText)};
      else if (tag === 'P') b = {type: 'paragraph', text: clean(n.innerText)};
      else if (tag === 'LI') b = {type: 'list_item', text: clean(n.innerText)};
      else if (tag === 'BUTTON' || (tag === 'A' && n.getAttribute('href'))) b = {type: tag === 'A' ? 'link' : 'button', text: clean(n.innerText), href: n.getAttribute('href') || null};
      else if (tag === 'IMG') b = {type: 'image', src: n.currentSrc || n.src, alt: n.alt};
      else if (['LABEL', 'BLOCKQUOTE', 'FIGCAPTION'].includes(tag)) b = {type: tag.toLowerCase(), text: clean(n.innerText)};
      else if (['SPAN', 'DIV'].includes(tag) && n.children.length === 0 && clean(n.innerText)) b = {type: 'text', text: clean(n.innerText)};
      if (b) { if (b.text === '' && b.type !== 'image') continue; blocks.push(b); if (b.type !== 'image') seen.add(n); }
    }
    const h = blocks.find(b => b.type === 'heading');
    sections.push({id: sec.id || null, tag: sec.tagName.toLowerCase(), heading: h ? h.text : null, blocks});
  }
  return {title: document.title, description: (document.querySelector('meta[name=description]') || {}).content || null, sections};
}
"""


def main():
    out, tabs_path, urls = sys.argv[1], sys.argv[2], sys.argv[3:]
    pages = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox"])
        pg = b.new_page(viewport={"width": 1440, "height": 900})
        for u in urls:
            pg.goto(u, wait_until="networkidle")
            pg.wait_for_timeout(800)
            d = pg.evaluate(JS)
            d["url"] = u
            pages.append(d)
            print("OK", u, len(d["sections"]), sum(len(s["blocks"]) for s in d["sections"]), flush=True)
        b.close()
    tabs = json.load(open(tabs_path))
    json.dump({"source": "https://duanamize.org", "extracted": "2026-12-01", "pages": pages, "case_study_tabs": tabs}, open(out, "w"), indent=1, ensure_ascii=False)


if __name__ == "__main__":
    main()
