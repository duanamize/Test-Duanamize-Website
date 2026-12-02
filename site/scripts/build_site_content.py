"""Build site/content/content.json from captured duanamize.org content.

Rules: facts unchanged (owner marked all claims Keep on 1 Dec 2026); blockchain/Web3
content removed per owner instruction; approved C2 rewrites applied; gaps marked
"[CONTENT NEEDED: ...]".
Usage: python3 -I build_site_content.py <project_dir>
"""
import json, re, sys

P = sys.argv[1]
src = json.load(open(f"{P}/content/content.json"))
lines = json.load(open(f"{P}/content/raw/case_study_lines.json"))
pages = src["pages"]

BLOCK = re.compile(r"blockchain|web3|defi\b|nft|smart contract|tokenomic|ethereum|solidity|ipfs", re.I)
changes = []  # log of every edit made to source content


def strip_bullet(t):
    return re.sub(r"^[•\-\s]+", "", t or "").strip()


def blocks(key):
    for s in pages[key]["sections"]:
        for b in s["blocks"]:
            yield s, b


def section(key, heading_start):
    for s in pages[key]["sections"]:
        if (s["heading"] or "").startswith(heading_start):
            return s
    raise KeyError(heading_start)


# ---------------------------------------------------------------- services
SERVICE_SLUGS = {
    "ai-machine-learning": "ai-machine-learning",
    "data-engineering": "data-engineering",
    "industry-40": "industry-4-0",
    "lean-six-sigma": "lean-six-sigma",
    "technology-consulting": "technology-consulting",
}
IMAGES = {
    "ai-machine-learning": "/images/services/ai-ml.jpg",
    "data-engineering": "/images/services/data-engineering.jpg",
    "industry-4-0": "/images/services/industry-4-0.jpg",
    "lean-six-sigma": "/images/services/lean-six-sigma.jpg",
    "technology-consulting": "/images/services/technology-consulting.jpg",
}

# home-page service cards carry price, short text, key capabilities, technologies
home_services = {}
svc_sec = section("home", "Enterprise-Grade")
cur = None
pending_price = None
mode = None
for b in svc_sec["blocks"]:
    t = b.get("text", "")
    if b["type"] == "text" and t.startswith("From $"):
        pending_price = t
    elif b["type"] == "heading" and b["level"] == 3 and t not in ("Ready to Transform Your Business?",):
        cur = {"title": t, "priceFrom": pending_price, "keyCapabilities": [], "technologies": []}
        home_services[t] = cur
        mode = None
    elif cur and b["type"] == "paragraph" and "short" not in cur:
        cur["short"] = t
    elif cur and b["type"] == "heading" and b["level"] == 4:
        mode = "keyCapabilities" if "Capabil" in t else "technologies"
    elif cur and b["type"] == "list_item" and mode == "keyCapabilities":
        cur["keyCapabilities"].append(t)
    elif cur and b["type"] == "text" and mode == "technologies":
        cur["technologies"].append(t)
    if b["type"] == "heading" and t == "Ready to Transform Your Business?":
        cur = None

services = []
for old, slug in SERVICE_SLUGS.items():
    key = f"service/{old}"
    secs = pages[key]["sections"]
    hero = secs[0]
    title = next(b["text"] for b in hero["blocks"] if b["type"] == "heading")
    lead = next(b["text"] for b in hero["blocks"] if b["type"] == "paragraph")
    ov = section(key, "Transform Your Business")
    ov_body = next(b["text"] for b in ov["blocks"] if b["type"] == "paragraph")
    benefits = [b["text"] for b in ov["blocks"] if b["type"] == "text"]
    cap = section(key, "Technical Capabilities")
    caps, c = [], None
    cap_intro = next(b["text"] for b in cap["blocks"] if b["type"] == "paragraph")
    for b in cap["blocks"]:
        if b["type"] == "heading" and b["level"] == 3:
            c = {"title": b["text"], "body": None, "tags": []}
            caps.append(c)
        elif c and b["type"] == "paragraph" and not c["body"]:
            c["body"] = b["text"]
        elif c and b["type"] == "text":
            c["tags"].append(b["text"])
    ind = section(key, "Industry Applications")
    inds, c = [], None
    ind_intro = next(b["text"] for b in ind["blocks"] if b["type"] == "paragraph")
    for b in ind["blocks"]:
        if b["type"] == "heading" and b["level"] == 3:
            c = {"name": b["text"], "useCases": [], "results": None}
            inds.append(c)
        elif c and b["type"] == "list_item":
            c["useCases"].append(b["text"])
        elif c and b["type"] == "paragraph":
            c["results"] = b["text"]
    bp = section(key, "Best Practices")
    practices, pitfalls, mode = [], [], None
    for b in bp["blocks"]:
        if b["type"] == "heading":
            mode = "bp" if "Best" in b["text"] else "pit"
        elif b["type"] == "list_item":
            if mode == "bp":
                ttl, _, body = b["text"].partition(": ")
                practices.append({"title": ttl, "body": body})
            else:
                pitfalls.append(b["text"])
    cta = secs[-1]
    cta_title = next(b["text"] for b in cta["blocks"] if b["type"] == "heading")
    cta_body = next(b["text"] for b in cta["blocks"] if b["type"] == "paragraph")
    price = next((b["text"] for b in cta["blocks"] if b["type"] == "text" and "$" in b["text"]), None)
    price = price.replace("Starting at From ", "From ") if price else None
    card_title = {"ai-machine-learning": "AI & Machine Learning", "data-engineering": "Data Engineering & Analytics",
                  "industry-4-0": "Industry 4.0 Solutions", "lean-six-sigma": "Lean Six Sigma",
                  "technology-consulting": "Technology Consulting"}[slug]
    hs = home_services[card_title]
    services.append({
        "slug": slug, "title": title, "navTitle": card_title, "short": hs["short"], "lead": lead,
        "priceFrom": price or hs["priceFrom"], "image": IMAGES[slug],
        "imageAlt": f"{card_title} illustration",
        "keyCapabilities": hs["keyCapabilities"], "technologies": hs["technologies"],
        "overview": {"title": "Transform your business with proven solutions", "body": ov_body, "benefits": benefits},
        "capabilitiesIntro": cap_intro, "capabilities": caps,
        "industriesIntro": ind_intro, "industries": inds,
        "bestPractices": practices, "pitfalls": pitfalls,
        "cta": {"title": cta_title, "body": cta_body},
    })
changes.append("Removed the Blockchain & Web3 service (service card, service page, pricing row, contact-form option, home and Terms mentions) per owner instruction.")

# ---------------------------------------------------------------- case studies
CASE_ORDER = ["healthcare-ai-transformation", "smart-manufacturing-revolution", "supply-chain-intelligence-platform",
              "edtech-learning-transformation", "gaming-platform-optimization"]
CASE_IMG = {"healthcare-ai-transformation": "/images/case-studies/healthcare.jpg"}
changes.append("Removed the FinTech Trading Platform case study: its client is a cryptocurrency exchange and the solution is blockchain-based throughout, so it could not be kept without blockchain content.")

# summary cards from success-stories page
cards = {}
tr = section("success-stories", "Transformations")
c, mode = None, None
industry_label = None
for b in tr["blocks"]:
    t = b.get("text", "")
    if b["type"] == "heading" and b["level"] == 3:
        c = {"title": t, "industry": industry_label, "keyResults": [], "technologies": []}
        cards[t] = c
        mode = "stats"
        stats = []
    elif b["type"] == "text" and c is None or (b["type"] == "text" and mode == "tech" and t in (
            "Healthcare", "Financial Technology", "Automotive", "Logistics & Supply Chain", "Education Technology", "Gaming & Entertainment")):
        industry_label = t
        if mode == "tech":
            c = None
    elif c and mode == "stats" and b["type"] == "text":
        stats.append(t)
        if len(stats) == 6:
            c["roi"], c["duration"] = stats[0], stats[2]
    elif c and b["type"] == "heading" and b["level"] == 4:
        mode = {"Challenge": "challenge", "Our Solution": "solution", "Key Results": "results", "Technologies Used": "tech"}[t]
    elif c and b["type"] == "paragraph" and mode in ("challenge", "solution"):
        c[mode] = t
    elif c and b["type"] == "text" and mode == "results":
        c["keyResults"].append(t)
    elif c and b["type"] == "text" and mode == "tech":
        c["technologies"].append(t)

TITLE_FOR = {
    "healthcare-ai-transformation": "Global Healthcare Network Transformation",
    "smart-manufacturing-revolution": "Smart Manufacturing Revolution",
    "supply-chain-intelligence-platform": "Supply Chain Intelligence Platform",
    "edtech-learning-transformation": "EdTech Learning Transformation",
    "gaming-platform-optimization": "Gaming Platform Optimization",
}
RELATED = {
    "healthcare-ai-transformation": ["ai-machine-learning", "data-engineering", "lean-six-sigma"],
    "smart-manufacturing-revolution": ["industry-4-0", "lean-six-sigma"],
    "supply-chain-intelligence-platform": ["data-engineering", "ai-machine-learning", "industry-4-0"],
    "edtech-learning-transformation": ["ai-machine-learning", "lean-six-sigma"],
    "gaming-platform-optimization": ["technology-consulting", "ai-machine-learning"],
}


def take_until(seq, i, stops):
    out = []
    while i < len(seq) and seq[i] not in stops:
        out.append(seq[i]); i += 1
    return out, i


def parse_case(slug):
    L = lines[slug]
    o = L["Overview"]
    d = {}
    d["executiveSummary"] = o[o.index("Executive Summary") + 1]
    i = o.index("Client Profile") + 1
    prof = {}
    while ":" in o[i]:
        k, v = o[i].split(":", 1); prof[k.strip()] = v.strip(); i += 1
    d["clientProfile"] = prof
    d["keyTechnologies"], _ = take_until(o, o.index("Key Technologies") + 1, {"Vertical Applications"})
    vi = o.index("Vertical Applications")
    d["verticalsIntro"] = o[vi + 1]
    d["verticals"], _ = take_until(o, vi + 2, {"Quick Facts"})
    qf = o[o.index("Quick Facts") + 1: o.index("Actions")]
    facts = dict(zip(qf[0::2], qf[1::2]))
    d["quickFacts"] = {"roi": facts.get("ROI Delivered"), "timeline": facts.get("Timeline"),
                       "teamSize": facts.get("Team Size"), "investment": facts.get("Investment")}
    ch = L["Challenge"]
    groups_titles = {"Business Impact", "Technical Challenges", "Organizational Challenges", "Market Pressures"}
    d["challenge"] = {"title": ch[0], "body": ch[1], "groups": []}
    i = 2
    while i < len(ch):
        if ch[i] in groups_titles:
            items, j = take_until(ch, i + 1, groups_titles)
            d["challenge"]["groups"].append({"title": ch[i], "items": items}); i = j
        else:
            i += 1
    so = L["Solution"]
    sol = {"title": so[0], "body": so[1]}
    sol["methodology"] = so[so.index("Methodology") + 1]
    heads = ["Key Innovations", "Technology Stack", "Competitive Differentiators", "Transformation Framework: The 4Ps"]
    sol["groups"] = []
    for h in heads[:3]:
        items, _ = take_until(so, so.index(h) + 1, set(heads))
        sol["groups"].append({"title": h, "items": items})
    fw = so[so.index(heads[3]) + 1:]
    sol["framework"] = [{"title": fw[k], "items": fw[k + 1:k + 4]} for k in range(0, len(fw), 4)]
    d["solution"] = sol
    pr = L["Process"]
    phases = []
    i = pr.index("Project Phases") + 1
    stop = "Data Collection & Stakeholder Engagement"
    while pr[i] != stop:
        if pr[i].isdigit():
            ph = {"title": pr[i + 1], "duration": pr[i + 2]}
            acts, j = take_until(pr, pr.index("Key Activities", i) + 1, {"Deliverables"})
            dels, j = take_until(pr, j + 1, {stop} | {str(n) for n in range(1, 9)})
            ph["activities"], ph["deliverables"] = acts, dels
            phases.append(ph); i = j
        else:
            i += 1
    eng = []
    for h in ["Research Methods", "Data Sources", "Key Stakeholders"]:
        items, _ = take_until(pr, pr.index(h) + 1, {"Research Methods", "Data Sources", "Key Stakeholders", "Implementation Challenges & Solutions"})
        eng.append({"title": h, "items": items})
    pairs = []
    k = pr.index("Implementation Challenges & Solutions") + 1
    while k < len(pr):
        if pr[k] == "Challenge":
            pairs.append({"challenge": pr[k + 1], "solution": pr[k + 3]}); k += 4
        else:
            k += 1
    d["process"] = {"phases": phases, "engagement": eng, "challenges": pairs}
    rs = L["Results"]
    metrics = []
    i = 1
    while rs[i] != "Qualitative Impact":
        metrics.append({"name": rs[i], "before": rs[i + 1], "after": rs[i + 3], "improvement": rs[i + 5]}); i += 7
    qual, j = take_until(rs, i + 1, {"Long-term Business Value"})
    lt, j = take_until(rs, j + 1, {"Client Testimonial"})
    quote = rs[j + 1].strip('"“”')
    d["results"] = {"metrics": metrics, "qualitative": qual, "longTerm": lt,
                    "testimonial": {"quote": quote, "name": rs[j + 2], "role": rs[j + 3]}}
    ins = L["Insights"]
    ih = ["What Worked Well", "Key Challenges", "Recommendations", "Strategic Insights for Leadership"]
    insights = {}
    for h, key in zip(ih, ["worked", "challenges", "recommendations", "leadership"]):
        items, _ = take_until(ins, ins.index(h) + 1, set(ih))
        insights[key] = items
    d["insights"] = insights
    return d


def scrub(obj, path=""):
    """Remove blockchain mentions: drop list items that are about blockchain, trim phrases in sentences."""
    if isinstance(obj, list):
        keep = []
        for x in obj:
            if isinstance(x, str) and BLOCK.search(x):
                changes.append(f"Removed item at {path}: \"{x}\"")
                continue
            keep.append(scrub(x, path))
        return keep
    if isinstance(obj, dict):
        return {k: scrub(v, f"{path}.{k}") for k, v in obj.items()}
    if isinstance(obj, str) and BLOCK.search(obj):
        new = obj.replace(", adaptive content delivery, and blockchain-verified micro-credentials that", " and adaptive content delivery that")
        new = re.sub(r",? and blockchain-verified (micro-)?credentials", "", new)
        new = re.sub(r",? and blockchain-verified credentials", "", new)
        if BLOCK.search(new):
            raise SystemExit(f"Unhandled blockchain text at {path}: {obj}")
        changes.append(f"Edited text at {path}: \"{obj}\" -> \"{new}\"")
        return new
    return obj


case_items = []
for slug in CASE_ORDER:
    card = cards[TITLE_FOR[slug]]
    detail = parse_case(slug)
    item = {
        "slug": slug, "title": TITLE_FOR[slug], "detailTitle": pages[f"case-study/{slug}"]["sections"][0]["heading"] if pages[f"case-study/{slug}"]["sections"][0]["heading"] else TITLE_FOR[slug],
        "industry": card["industry"], "roi": card["roi"], "duration": card["duration"],
        "summaryChallenge": card["challenge"], "summarySolution": card["solution"],
        "keyResults": card["keyResults"], "technologies": card["technologies"],
        "relatedServices": RELATED[slug], "image": CASE_IMG.get(slug),
        **detail,
    }
    case_items.append(scrub(item, f"caseStudies.{slug}"))

# detail page H1 from structured header (first heading of page)
for it in case_items:
    for s in pages[f"case-study/{it['slug']}"]["sections"]:
        h = next((b["text"] for b in s["blocks"] if b["type"] == "heading" and b["level"] == 1), None)
        if h:
            it["detailTitle"] = h; break

# ---------------------------------------------------------------- engagement models (home #pricing)
pr_sec = section("home", "Flexible Engagement")
models, m, mode = [], None, None
specialized = []
for b in pr_sec["blocks"]:
    t = b.get("text", "")
    if b["type"] == "heading" and b["level"] == 3 and t not in ("Specialized Service Pricing", "ROI Guarantee"):
        m = {"name": t, "subtitle": None, "price": None, "priceUnit": None, "summary": None, "included": [], "benefits": [], "idealFor": None}
        models.append(m); mode = "head"
    elif b["type"] == "heading" and t in ("Specialized Service Pricing", "ROI Guarantee"):
        m = None; mode = "spec" if t.startswith("Spec") else "roi"
    elif m and mode == "head" and b["type"] == "paragraph" and not m["subtitle"]:
        m["subtitle"] = t
    elif m and mode == "head" and b["type"] == "text":
        if not m["price"]:
            m["price"] = t
        else:
            m["priceUnit"] = t
    elif m and mode == "head" and b["type"] == "paragraph":
        m["summary"] = t
    elif m and b["type"] == "heading" and b["level"] == 4:
        mode = {"What's Included": "included", "Key Benefits": "benefits", "Ideal For": "ideal"}[t]
    elif m and mode == "included" and b["type"] == "list_item":
        m["included"].append(t.replace("→", "to"))
    elif m and mode == "benefits" and b["type"] == "text":
        m["benefits"].append(t)
    elif m and mode == "ideal" and b["type"] == "paragraph":
        m["idealFor"] = t
    elif mode == "spec":
        if b["type"] == "heading" and b["level"] == 4:
            specialized.append({"name": t})
        elif b["type"] == "text" and t.startswith("$"):
            specialized[-1]["price"] = t
        elif b["type"] == "paragraph":
            specialized[-1]["description"] = t
        elif b["type"] == "text" and t.startswith("Duration"):
            specialized[-1]["duration"] = t.replace("Duration: ", "")
    elif mode == "roi" and b["type"] == "paragraph":
        guarantee = t
specialized = [s for s in specialized if not BLOCK.search(s["name"] + s.get("description", ""))]
models[2]["price"], models[2]["priceUnit"] = models[2]["price"], models[2]["priceUnit"]

# ---------------------------------------------------------------- approach (home #process)
ps = section("home", "Proven Methodology")
phases, ph, mode = [], None, None
methods = []
for b in ps["blocks"]:
    t = b.get("text", "")
    if b["type"] == "heading" and t == "Our Core Methodologies":
        ph = None; mode = "meth"; continue
    if b["type"] == "text" and t.startswith("Step "):
        ph = {"step": int(t.split()[1]), "title": None, "duration": None, "description": None, "deliverables": [], "outcome": None}
        phases.append(ph); mode = "ph"
    elif ph and mode == "ph" and b["type"] == "heading" and b["level"] == 3:
        ph["title"] = t
    elif ph and mode == "ph" and b["type"] == "text" and not ph["duration"]:
        ph["duration"] = t
    elif ph and mode == "ph" and b["type"] == "paragraph" and not ph["description"]:
        ph["description"] = t
    elif b["type"] == "heading" and t == "Deliverables":
        mode = "del"
    elif b["type"] == "heading" and t == "Key Outcome":
        mode = "out"
    elif mode == "del" and b["type"] == "list_item":
        ph["deliverables"].append(t)
    elif mode == "out" and b["type"] == "paragraph":
        ph["outcome"] = t; mode = "ph"
    elif b["type"] == "heading" and t == "Our Core Methodologies":
        ph = None; mode = "meth"
    elif mode == "meth" and b["type"] == "heading" and b["level"] == 4:
        methods.append({"title": t, "body": None, "points": []})
    elif mode == "meth" and b["type"] == "paragraph":
        methods[-1]["body"] = t
    elif mode == "meth" and b["type"] == "list_item":
        methods[-1]["points"].append(t)

# ---------------------------------------------------------------- about
ab = pages["about"]
lead_sec = section("about", "Leaders in Digital")
lead_par = next(b["text"] for b in lead_sec["blocks"] if b["type"] == "paragraph")
pillars, cur = [], None
diff_pars, adv = [], []
mode = None
for b in lead_sec["blocks"]:
    t = b.get("text", "")
    if b["type"] == "heading" and b["level"] == 3 and t != "What Makes Us Different":
        cur = {"title": t, "body": None}; pillars.append(cur)
    elif cur and b["type"] == "paragraph" and not cur["body"]:
        cur["body"] = t
    if b["type"] == "heading" and t == "Beyond Technology":
        cur = None; mode = "diff"
    elif b["type"] == "heading" and t == "Competitive Advantage":
        mode = "adv"
    elif mode == "diff" and b["type"] == "paragraph":
        diff_pars.append(t)
    elif mode == "adv" and b["type"] == "list_item":
        ttl, _, body = strip_bullet(t).partition(": ")
        adv.append({"title": ttl, "body": body})

team_sec = section("about", "Our Leadership")
team_intro = next(b["text"] for b in team_sec["blocks"] if b["type"] == "paragraph")
leaders = [
    {"name": "Dr. Selvan C", "role": "Managing Director", "photo": "/images/team/selvan.png",
     "tags": ["Doctorate in Lean Six Sigma", "Data Science Expert", "Master Black Belt", "Global Leader"],
     "bio": None, "stats": ["4 Patents Submitted", "5,000+ Professionals Trained", "15% Efficiency Gains", "600+ Programs Delivered"],
     "listTitle": "Key Accomplishments", "list": []},
    {"name": "Kalpanadevi Sridharan", "role": "Director", "photo": None,
     "tags": ["15+ Years Experience", "Lean Six Sigma Expert", "Healthcare Specialist"],
     "bio": None, "stats": ["INR 6.5 Cr Savings", "150+ Projects Mentored", "20+ Training Sessions", "100+ Professionals Impacted"],
     "listTitle": "Core Expertise", "list": []},
]
li = 0
for b in team_sec["blocks"]:
    if b["type"] == "heading" and b["level"] == 2 and b["text"] in ("Dr. Selvan C", "Kalpanadevi Sridharan"):
        li = 0 if b["text"].startswith("Dr.") else 1
    elif b["type"] == "paragraph" and len(b["text"]) > 120:
        leaders[li]["bio"] = b["text"]
    elif b["type"] == "list_item":
        leaders[li]["list"].append(strip_bullet(b["text"]))
for L_ in leaders:
    for s in L_["stats"] + L_["tags"]:
        assert any(s == b.get("text") for _, b in blocks("about")), s

# ---------------------------------------------------------------- legal
def legal(key):
    out = {"title": None, "updated": None, "sections": []}
    cur = None
    for s, b in blocks(key):
        if s["heading"] is None and b["type"] != "heading":
            pass
        t = b.get("text", "")
        if b["type"] == "heading" and b["level"] == 1:
            out["title"] = t
        elif b["type"] == "heading":
            cur = {"heading": t, "level": b["level"], "blocks": []}; out["sections"].append(cur)
        elif b["type"] in ("paragraph", "list_item") and t:
            if t.lower().startswith("last updated"):
                out["updated"] = t.split(":", 1)[1].strip() if ":" in t else t
                continue
            if cur is None:
                cur = {"heading": None, "level": 2, "blocks": []}; out["sections"].append(cur)
            item = {"type": "li" if b["type"] == "list_item" else "p", "text": strip_bullet(t) if b["type"] == "list_item" else t}
            if BLOCK.search(item["text"]):
                changes.append(f"Removed from {key}: \"{t}\"")
                continue
            cur["blocks"].append(item)
    footer = ("Quick Links", "Services", "Company", "Resources", "Stay Updated", "Duanamize Global Services")
    out["sections"] = [s for s in out["sections"] if s["heading"] not in footer and (s["blocks"] or s["heading"])]
    while out["sections"] and not out["sections"][-1]["blocks"]:
        out["sections"].pop()
    return out

privacy, terms = legal("privacy-policy"), legal("terms-of-service")

# ---------------------------------------------------------------- industries (derived only from existing content)
INDUSTRIES = [
    {"slug": "healthcare", "name": "Healthcare", "match": ["Healthcare"], "cases": ["healthcare-ai-transformation"]},
    {"slug": "fintech", "name": "FinTech and Financial Services", "match": ["FinTech", "Financial Services"], "cases": []},
    {"slug": "supply-chain-logistics", "name": "Supply Chain and Logistics", "match": ["Supply Chain"], "cases": ["supply-chain-intelligence-platform"]},
    {"slug": "automotive-manufacturing", "name": "Automotive and Manufacturing", "match": ["Manufacturing", "Automotive"], "cases": ["smart-manufacturing-revolution"]},
    {"slug": "edtech", "name": "EdTech", "match": [], "cases": ["edtech-learning-transformation"]},
    {"slug": "gaming-entertainment", "name": "Gaming and Entertainment", "match": [], "cases": ["gaming-platform-optimization"]},
]
industries = []
for ind in INDUSTRIES:
    apps = []
    for s in services:
        for a in s["industries"]:
            if a["name"] in ind["match"]:
                apps.append({"service": s["slug"], "serviceTitle": s["navTitle"], "useCases": a["useCases"], "results": a["results"]})
    industries.append({"slug": ind["slug"], "name": ind["name"], "applications": apps, "caseStudies": ind["cases"]})

# ---------------------------------------------------------------- site + home
home_hero = section("home", "Technology & Management")
content = {
    "_meta": {
        "source": "duanamize.org, captured 1 Dec 2026. Owner reviewed all 187 published figures and marked them Keep; content on one discontinued service line removed on owner instruction (see docs/content_changes.md).",
        "editing": "Edit any text here and rebuild. Do not change keys. Values starting with [CONTENT NEEDED] render as visible placeholders.",
    },
    "site": {
        "name": "Duanamize Global Services",
        "legalName": "Duanamize Global Services Private Limited",
        "url": "https://duanamize.org",
        "description": src["site"]["tagline_meta"].replace("AI, Blockchain, ", "AI, ") if src["site"]["tagline_meta"] else None,
        "logo": {"src": "/images/logo.png", "width": 143, "height": 128, "alt": "Duanamize Global Services"},
        "contact": {
            "email": "clientpartner@duanamize.org", "privacyEmail": "privacy@duanamize.org", "legalEmail": "legal@duanamize.org",
            "phone": "+91 99447 19972", "phoneHref": "tel:+919944719972",
            "office": {"country": "India", "address": "Sembakkam, Chennai 600073", "timezone": "IST (UTC+5:30)"},
            "responseNote": "We'll respond within 2 hours during business hours.",
        },
        "primaryCta": {"label": "Book a consultation", "href": "/contact/"},
        "booking": {"url": None, "note": "[CONTENT NEEDED: calendar booking link (Zoho Bookings, Calendly or Microsoft Bookings)]"},
        "whatsapp": {"enabled": False, "number": "919944719972", "note": "Set enabled to true once +91 99447 19972 is confirmed as a WhatsApp Business number"},
        "social": [],
        "registeredOffice": "[CONTENT NEEDED: registered office address and CIN]",
        "copyright": "Duanamize Global Services Private Limited. All rights reserved.",
    },
    "home": {
        "hero": {
            "eyebrow": "Transforming Businesses with AI & Innovation",
            "title": "Technology & Management Consulting That Delivers Results",
            "lead": "We help companies apply AI, data, Industry 4.0 and Lean Six Sigma to real business problems. We build the team and the product, run it with you, then hand it over.",
            "primaryCta": {"label": "Book a free consultation", "href": "/contact/"},
            "secondaryCta": {"label": "See success stories", "href": "/case-studies/"},
            "image": "/images/hero.jpg",
        },
        "badges": ["Fortune 500 Trusted", "Transparent Pricing", "24/7 Global Support", "99.9% Uptime SLA"],
        "stats": [{"value": "75+", "label": "Global projects"}, {"value": "95%", "label": "Success rate"}, {"value": "3X", "label": "ROI average"}],
        "serviceModels": [
            {"label": "Dedicated Team", "detail": "Build-Operate-Transfer", "href": "/engagement-models/#dedicated-team-model"},
            {"label": "Floating Team", "detail": "$10K-$20K/mo", "href": "/engagement-models/#floating-team-model"},
            {"label": "MVP Development", "detail": "3-6 Months", "href": "/engagement-models/#floating-team-model"},
        ],
        "servicesIntro": {"eyebrow": "Our core services", "title": "Enterprise-Grade Technology Solutions",
                          "body": "Five practices, one aim: technology that fixes a business problem you can measure."},
        "differentiator": {"eyebrow": "What makes us different", "title": "Beyond technology",
                           "body": "We start from the business problem, then choose the technology. Often that means combining several.",
                           "cta": {"label": "About Duanamize", "href": "/about/"}},
        "approachIntro": {"eyebrow": "Our process", "title": "Proven Methodology for Success",
                          "body": "Every engagement follows four phases, each with a set timeframe, named deliverables and a clear outcome."},
        "caseStudiesIntro": {"eyebrow": "Success stories", "title": "Transformations That Deliver Results",
                             "body": "Each project represents a unique challenge solved through our proven methodology combining technology excellence with strategic business transformation."},
        "engagementIntro": {"eyebrow": "Transparent pricing", "title": "Flexible Engagement Models",
                            "body": "Choose the engagement model that best fits your project requirements and budget. All our pricing includes quality assurance, project management, and ongoing support."},
        "closing": {"title": "Ready to Transform Your Business?",
                    "body": "Tell us what you are trying to fix. We will come back with a plan that fits how you already work.",
                    "primaryCta": {"label": "Book a consultation", "href": "/contact/"},
                    "secondaryCta": {"label": "Send project details", "href": "/contact/#enquiry"}},
    },
    "services": services,
    "approach": {
        "title": "Proven Methodology for Success",
        "lead": "Every engagement follows four phases, each with a set timeframe, named deliverables and a clear outcome.",
        "phases": phases,
        "methodologiesTitle": "Our Core Methodologies",
        "methodologies": methods,
        "backbone": {"title": "Proven Methodology", "body": "From Value Stream Mapping to DMAIC - driven by Lean Six Sigma and human-centered design."},
        "badges": ["95% Project Success Rate", "99.9% Uptime SLA", "24/7 Support"],
    },
    "engagement": {
        "title": "Flexible Engagement Models",
        "lead": "Choose the engagement model that best fits your project requirements and budget. All our pricing includes quality assurance, project management, and ongoing support.",
        "models": models,
        "specializedTitle": "Specialized Service Pricing",
        "specialized": specialized,
        "guarantee": {"title": "ROI Guarantee", "body": guarantee,
                      "primaryCta": {"label": "Schedule ROI assessment", "href": "/contact/"},
                      "secondaryCta": {"label": "View success stories", "href": "/case-studies/"}},
    },
    "caseStudies": {
        "title": "Success Stories",
        "lead": "Real transformations, measurable results. Discover how we've helped industry leaders achieve breakthrough business outcomes through our holistic technology and management solutions.",
        "image": "/images/success-stories.jpg",
        "stats": [{"value": "75+", "label": "Total projects delivered"}, {"value": "420%", "label": "Average ROI delivered"},
                  {"value": "98.7%", "label": "Client satisfaction rate"}, {"value": "5+", "label": "Industries served"}],
        "listTitle": "Transformations That Deliver Results",
        "listIntro": "Each project represents a unique challenge solved through our proven methodology combining technology excellence with strategic business transformation.",
        "items": case_items,
        "closing": {"title": "Ready to Write Your Success Story?",
                    "body": "Join the ranks of industry leaders who have transformed their businesses with our proven methodologies. Let's discuss how we can deliver similar breakthrough results for your organization."},
    },
    "industries": {
        "title": "Industries we serve",
        "lead": "We serve clients across Healthcare, FinTech, Supply Chain, Logistics, Automotive and EdTech industries. From innovative startups to CMM Level-5 enterprises, our customers consistently find our services exceed their expectations with custom solutions tailored to meet their unique business needs.",
        "items": industries,
        "gapNote": "[CONTENT NEEDED: industry page copy - 2-3 problems you solve per industry and typical engagements]",
    },
    "about": {
        "title": "About Duanamize",
        "lead": "Transforming businesses through holistic solutions that combine technology with strategic management excellence",
        "image": "/images/about.jpg",
        "storyTitle": "Leaders in Digital Transformation",
        "story": lead_par,
        "pillars": pillars,
        "differentTitle": "What Makes Us Different",
        "differentSubtitle": "Beyond Technology",
        "different": diff_pars,
        "advantageTitle": "Competitive Advantage",
        "advantages": adv,
        "teamTitle": "Our Leadership Team",
        "teamIntro": team_intro,
        "leaders": leaders,
        "timelineGap": "[CONTENT NEEDED: company history milestones by year]",
    },
    "contact": {
        "title": "Get in touch",
        "lead": "Schedule a free consultation with our experts. We'll analyze your requirements and provide a customized solution roadmap within 24 hours.",
        "formTitle": "Start Your Project Today",
        "formLead": "Tell us about your project requirements and we'll get back to you within 2 hours.",
        "projectTypes": ["AI/ML Implementation", "Industry 4.0 Integration", "Data Engineering", "Process Optimization",
                         "Technology Consulting", "Custom Software Development", "Digital Transformation"],
        "placeholders": {"fullName": "John Doe", "email": "john@company.com", "company": "Your Company", "phone": "+91 98765 43210",
                         "description": "Tell us about your project requirements, timeline, budget range, and specific goals...",
                         "budget": "$10K - $50K", "timeline": "3-6 months"},
        "consentText": "By submitting this form, you agree to our Privacy Policy and Terms of Service. We'll respond within 2 hours during business hours.",
        "routes": [
            {"kind": "chat", "title": "Start a Conversation", "body": "Get instant responses to your queries", "action": "Live Chat", "note": "24/7 Available"},
            {"kind": "booking", "title": "Schedule a Consultation", "body": "Book a free strategy session with our experts", "action": "Book Meeting", "note": "Free 30-min session"},
            {"kind": "email", "title": "Send us an Email", "body": "Detailed project requirements and proposals", "action": "Send Email", "note": "Response in 2 hours"},
            {"kind": "phone", "title": "Call Our Experts", "body": "Speak directly with our technical consultants", "action": "Call Now", "note": "+91 99447 19972"},
        ],
        "officesTitle": "Global Offices",
        "guarantee": {"title": "Response Guarantee", "body": "We guarantee a response within 2 hours during business hours, and a detailed project proposal within 24 hours.", "stat": "99% Response Rate"},
        "success": "Thank you. Your project details have been sent. We'll respond within 2 hours during business hours.",
        "error": "Something went wrong and your details were not sent. Please email clientpartner@duanamize.org or call +91 99447 19972.",
    },
    "legal": {"privacy": privacy, "terms": terms},
    "notFound": {"title": "We couldn't find that page", "body": "The link may be old or mistyped. These pages are a good place to start:",
                 "links": [{"label": "Services", "href": "/services/"}, {"label": "Success stories", "href": "/case-studies/"}, {"label": "Contact us", "href": "/contact/"}]},
}

# final safety: no blockchain mentions anywhere
dump = json.dumps(content)
assert not BLOCK.search(dump), [m.group(0) for m in BLOCK.finditer(dump)][:5]
json.dump(content, open(f"{P}/site/content/content.json", "w"), indent=1, ensure_ascii=False)
with open(f"{P}/docs/content_changes.md", "w") as f:
    f.write("# Content changes from duanamize.org to the new site\n\nEvery edit to source text, generated by the content build script.\n\n")
    f.write("## Owner instruction: remove blockchain related info\n\n")
    for ch in changes:
        f.write(f"- {ch}\n")
    f.write("\n## Approved tone rewrites (from docs/mapping.md C2)\n\n- Home hero lead, home services intro, approach intro, home differentiator line and closing CTA body use the approved rewrites. All other text is as published, with bullets and duplicated labels (\"Starting at From\") cleaned up.\n- Primary call to action standardised to \"Book a consultation\".\n")
print("services", len(services), "cases", len(case_items), "models", len(models), "specialized", len(specialized), "industries", len(industries), "changes", len(changes))
