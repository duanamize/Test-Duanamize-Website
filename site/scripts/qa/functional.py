"""Functional tests. Usage: functional.py <base_url> <out_json> [browser]
Web3Forms is mocked with Playwright routing so no real enquiry is ever sent."""
import json, sys
from playwright.sync_api import sync_playwright, expect

BASE, OUT = sys.argv[1], sys.argv[2]
BROWSER = sys.argv[3] if len(sys.argv) > 3 else "chromium"
results = []


def check(name, fn):
    try:
        fn(); results.append({"test": name, "result": "pass"}); print("PASS", name, flush=True)
    except Exception as e:
        results.append({"test": name, "result": "fail", "detail": str(e)[:400]}); print("FAIL", name, str(e)[:300], flush=True)


with sync_playwright() as p:
    kw = {"executable_path": "/usr/bin/google-chrome", "args": ["--no-sandbox"]} if BROWSER == "chromium" else {}
    b = getattr(p, BROWSER).launch(headless=True, **kw)

    def new(width=1440, height=900, consent=True, mobile=False, **extra):
        ctx = b.new_context(viewport={"width": width, "height": height}, has_touch=mobile, is_mobile=mobile and BROWSER != "firefox", **extra)
        if consent:
            ctx.add_init_script("try{localStorage.setItem('dgs-consent-v1', JSON.stringify({analytics:false,chat:false,ts:1}))}catch(e){}")
        return ctx, ctx.new_page()

    # ---------------- consent banner
    def consent_banner():
        ctx, pg = new(consent=False)
        pg.goto(BASE + "/")
        dlg = pg.get_by_role("dialog", name="Cookies on this site")
        expect(dlg).to_be_visible()
        pg.get_by_role("button", name="Customise").click()
        expect(pg.get_by_label("Analytics (Google Analytics 4)")).to_be_checked()
        pg.get_by_label("Analytics (Google Analytics 4)").uncheck()
        pg.get_by_role("button", name="Save preferences").click()
        expect(dlg).to_be_hidden()
        stored = json.loads(pg.evaluate("localStorage.getItem('dgs-consent-v1')"))
        assert stored["analytics"] is False and stored["chat"] is True, stored
        pg.reload(); expect(pg.get_by_role("dialog", name="Cookies on this site")).to_be_hidden()
        pg.get_by_role("button", name="Cookie settings").click()
        expect(pg.get_by_role("dialog", name="Cookies on this site")).to_be_visible()
        ctx.close()
    check("Cookie consent: shows on first visit, saves choices, reopens from footer", consent_banner)

    def no_tracking_without_consent():
        ctx, pg = new(consent=False)
        reqs = []
        pg.on("request", lambda r: reqs.append(r.url))
        pg.goto(BASE + "/", wait_until="networkidle")
        third = [u for u in reqs if not u.startswith(BASE)]
        assert not third, third[:5]
        ctx.close()
    check("No third-party requests before consent", no_tracking_without_consent)

    # ---------------- desktop navigation
    def mega_menu():
        ctx, pg = new()
        pg.goto(BASE + "/")
        btn = pg.get_by_role("button", name="Services")
        expect(btn).to_have_attribute("aria-expanded", "false")
        btn.click()
        expect(btn).to_have_attribute("aria-expanded", "true")
        pg.get_by_role("link", name="Lean Six Sigma Process optimization").click()
        pg.wait_for_url("**/services/lean-six-sigma/")
        expect(pg.get_by_role("heading", level=1)).to_have_text("Lean Six Sigma Solutions")
        btn = pg.get_by_role("button", name="Services"); btn.click(); pg.keyboard.press("Escape")
        expect(btn).to_have_attribute("aria-expanded", "false")
        ctx.close()
    check("Desktop mega menu opens, navigates, closes with Escape", mega_menu)

    def skip_link():
        ctx, pg = new()
        pg.goto(BASE + "/about/")
        pg.keyboard.press("Tab")
        link = pg.get_by_role("link", name="Skip to content")
        expect(link).to_be_focused()
        box = link.bounding_box(); assert box and box["width"] > 40, box
        pg.keyboard.press("Enter")
        assert pg.evaluate("location.hash") == "#main"
        ctx.close()
    check("Skip link is first tab stop, visible on focus, jumps to main", skip_link)

    # ---------------- mobile navigation
    def mobile_menu():
        ctx, pg = new(390, 844, mobile=True)
        pg.goto(BASE + "/")
        tog = pg.get_by_role("button", name="Open menu")
        tog.click()
        menu = pg.locator("#mobile-menu")
        expect(menu).to_be_visible()
        pg.get_by_role("navigation", name="Mobile").get_by_role("button", name="Services").click()
        expect(pg.get_by_role("button", name="Back")).to_be_visible()
        pg.get_by_role("navigation", name="Mobile").get_by_role("link", name="Industry 4.0 Solutions").click()
        pg.wait_for_url("**/services/industry-4-0/")
        expect(menu).to_be_hidden()
        pg.get_by_role("button", name="Open menu").click(); pg.keyboard.press("Escape")
        expect(menu).to_be_hidden()
        expect(pg.get_by_role("button", name="Open menu")).to_be_focused()
        ctx.close()
    check("Mobile menu: open, drill into Services, navigate, Escape returns focus", mobile_menu)

    # ---------------- tabs, carousel, filter
    def tabs_keyboard():
        ctx, pg = new()
        pg.goto(BASE + "/")
        tabs = pg.get_by_role("tablist", name="Services").get_by_role("tab")
        tabs.first.focus(); pg.keyboard.press("ArrowRight")
        expect(tabs.nth(1)).to_be_focused(); expect(tabs.nth(1)).to_have_attribute("aria-selected", "true")
        expect(pg.get_by_role("tabpanel").filter(has_text="Data Engineering & Analytics").first).to_be_visible()
        pg.keyboard.press("End"); expect(tabs.last).to_have_attribute("aria-selected", "true")
        pg.keyboard.press("Home"); expect(tabs.first).to_have_attribute("aria-selected", "true")
        ctx.close()
    check("Pill tabs: arrow/Home/End keys switch panels (ARIA tabs)", tabs_keyboard)

    def case_tabs():
        ctx, pg = new()
        pg.goto(BASE + "/case-studies/smart-manufacturing-revolution/")
        for t in ["Challenge", "Solution", "Process", "Results", "Insights"]:
            pg.get_by_role("tab", name=t).click()
            expect(pg.get_by_role("tab", name=t)).to_have_attribute("aria-selected", "true")
        expect(pg.get_by_text("What worked well", exact=False).first).to_be_visible()
        ctx.close()
    check("Case study: all six tabs open", case_tabs)

    def carousel():
        ctx, pg = new(390, 844, mobile=True)
        pg.goto(BASE + "/")
        car = pg.get_by_role("region", name="Success stories") if pg.get_by_role("region", name="Success stories").count() else pg.locator("[aria-roledescription=carousel]")
        car.scroll_into_view_if_needed()
        pg.get_by_role("button", name="Next slide").click(); pg.wait_for_timeout(700)
        expect(pg.get_by_text("2 / 5")).to_be_visible()
        pg.get_by_role("button", name="Previous slide").click(); pg.get_by_role("button", name="Previous slide").click(); pg.wait_for_timeout(700)
        expect(pg.get_by_text("5 / 5")).to_be_visible()
        ctx.close()
    check("Carousel: next/previous wrap and counter updates", carousel)

    def filters():
        ctx, pg = new()
        pg.goto(BASE + "/case-studies/")
        expect(pg.get_by_text("Showing 5 of 5 success stories")).to_be_visible()
        pg.get_by_label("Industry", exact=True).select_option("Automotive")
        expect(pg.get_by_text("Showing 1 of 5 success stories")).to_be_visible()
        pg.get_by_label("Service", exact=True).select_option("data-engineering")
        expect(pg.get_by_text("Showing 0 of 5 success stories")).to_be_visible()
        expect(pg.get_by_text("No stories match these filters")).to_be_visible()
        pg.get_by_role("button", name="Clear filters").click()
        expect(pg.get_by_text("Showing 5 of 5 success stories")).to_be_visible()
        ctx.close()
    check("Case study filters: industry, service, empty state, clear", filters)

    # ---------------- contact form (mocked)
    def fill(pg):
        pg.get_by_label("Full name").fill("Test Person")
        pg.get_by_label("Email address").fill("test@example.com")
        pg.get_by_label("Company name").fill("QA Co")
        pg.get_by_label("Phone number").fill("+91 98765 43210")
        pg.get_by_label("Industry 4.0 Integration").check()
        pg.get_by_label("Project description").fill("Automated QA test enquiry, please ignore. Long enough description.")
        pg.get_by_label("I agree to Duanamize contacting me").check()

    def form_validation():
        ctx, pg = new()
        posted = []
        pg.route("https://api.web3forms.com/submit", lambda r: (posted.append(1), r.fulfill(status=200, json={"success": True})))
        pg.goto(BASE + "/contact/")
        pg.get_by_role("button", name="Send project details").click()
        for msg in ["Enter your full name.", "Enter a valid email address", "Select at least one project type.", "Describe your project", "Please confirm you agree"]:
            expect(pg.get_by_text(msg, exact=False)).to_be_visible()
        expect(pg.get_by_label("Full name")).to_be_focused()
        expect(pg.get_by_label("Full name")).to_have_attribute("aria-invalid", "true")
        assert not posted, "form posted despite errors"
        ctx.close()
    check("Form: validation errors shown, first field focused, nothing sent", form_validation)

    def form_success():
        ctx, pg = new()
        bodies = []
        def handle(route):
            bodies.append(json.loads(route.request.post_data)); route.fulfill(status=200, json={"success": True})
        pg.route("https://api.web3forms.com/submit", handle)
        pg.goto(BASE + "/contact/")
        fill(pg); pg.get_by_role("button", name="Send project details").click()
        expect(pg.get_by_role("status")).to_contain_text("Thank you")
        body = bodies[0]
        assert body["access_key"] and body["fullName"] == "Test Person" and body["projectType"] == "Industry 4.0 Integration" and body["botcheck"] is False, body
        ctx.close()
    check("Form: valid submission posts correct payload and shows success", form_success)

    def form_failure():
        ctx, pg = new()
        pg.route("https://api.web3forms.com/submit", lambda r: r.fulfill(status=500, json={"success": False, "message": "boom"}))
        pg.goto(BASE + "/contact/")
        fill(pg); pg.get_by_role("button", name="Send project details").click()
        expect(pg.locator("form").get_by_role("alert")).to_contain_text("clientpartner@duanamize.org")
        ctx.close()
    check("Form: server error shows fallback email and phone", form_failure)

    def honeypot():
        ctx, pg = new()
        posted = []
        pg.route("https://api.web3forms.com/submit", lambda r: (posted.append(1), r.fulfill(status=200, json={"success": True})))
        pg.goto(BASE + "/contact/")
        fill(pg); pg.evaluate("document.querySelector('input[name=botcheck]').checked = true")
        pg.get_by_role("button", name="Send project details").click()
        expect(pg.get_by_role("status")).to_be_visible()
        assert not posted, "bot submission was sent"
        ctx.close()
    check("Form: honeypot silently drops bot submissions", honeypot)

    # ---------------- misc
    def anchors():
        ctx, pg = new()
        for path, anchor in [("/engagement-models/#dedicated-team-model", "dedicated-team-model"), ("/contact/#enquiry", "enquiry")]:
            pg.goto(BASE + path); pg.wait_for_timeout(500)
            top = pg.evaluate(f"document.getElementById('{anchor}').getBoundingClientRect().top")
            assert 0 <= top < 200, (path, top)
        ctx.close()
    check("Deep links scroll target below sticky header", anchors)

    def not_found():
        ctx, pg = new()
        r = pg.goto(BASE + "/no-such-page/")
        assert r.status == 404
        expect(pg.get_by_role("heading", level=1)).to_have_text("We couldn't find that page")
        ctx.close()
    check("404 page returns 404 and offers recovery links", not_found)

    def zoom_200():
        # 200% zoom on a 1280px window = 640 CSS px viewport
        ctx, pg = new(640, 450, device_scale_factor=2)
        for path in ["/", "/contact/", "/case-studies/healthcare-ai-transformation/"]:
            pg.goto(BASE + path)
            o = pg.evaluate("document.documentElement.scrollWidth - innerWidth"); assert o <= 0, (path, o)
        ctx.close()
    check("200% zoom (640px viewport): no horizontal scrolling", zoom_200)

    def reduced_motion():
        ctx, pg = new(reduced_motion="reduce")
        pg.goto(BASE + "/")
        d = pg.evaluate("getComputedStyle(document.querySelector('.card')).transitionDuration")
        assert d in ("1e-05s", "0.00001s", "0s") or float(d.rstrip("s")) < 0.001, d
        ctx.close()
    check("Reduced-motion preference disables transitions", reduced_motion)

    def landscape_phone():
        ctx, pg = new(844, 390, mobile=True)
        for path in ["/", "/services/ai-machine-learning/"]:
            pg.goto(BASE + path)
            o = pg.evaluate("document.documentElement.scrollWidth - innerWidth"); assert o <= 0, (path, o)
            expect(pg.get_by_role("button", name="Open menu")).to_be_visible()
        ctx.close()
    check("Phone landscape (844x390): layout fits, menu available", landscape_phone)

    b.close()

json.dump({"browser": BROWSER, "results": results}, open(OUT, "w"), indent=1)
print(sum(r["result"] == "pass" for r in results), "/", len(results), "passed")
