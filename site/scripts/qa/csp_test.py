import json, sys
from playwright.sync_api import sync_playwright
pol = json.load(open('/home/claude/duanamize-rebuild/site/deploy/response-headers-policy.json'))['ResponseHeadersPolicyConfig']['SecurityHeadersConfig']['ContentSecurityPolicy']['ContentSecurityPolicy']
pol = pol.replace('; upgrade-insecure-requests', '')  # local test server is plain http
BASE = 'http://localhost:4173'
viol = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 1280, 'height': 900})
    ctx.add_init_script("localStorage.setItem('dgs-consent-v1', JSON.stringify({analytics:true,chat:true,ts:1}))")
    def add_csp(route):
        r = route.fetch(); h = dict(r.headers)
        if 'text/html' in h.get('content-type', ''):
            h['content-security-policy'] = pol
        route.fulfill(response=r, headers=h)
    ctx.route(BASE + '/**', add_csp)
    pg = ctx.new_page()
    pg.on('console', lambda m: viol.append(m.text[:220]) if 'Content Security Policy' in m.text or 'Refused' in m.text else None)
    reqs = []
    pg.on('request', lambda r: reqs.append(r.url))
    for path in ['/', '/contact/', '/case-studies/healthcare-ai-transformation/', '/services/lean-six-sigma/']:
        pg.goto(BASE + path, wait_until='networkidle'); pg.wait_for_timeout(2500)
    pg.route('https://api.web3forms.com/submit', lambda r: r.fulfill(status=200, json={'success': True}))
    tawk = sorted(set(u.split('/')[2] for u in reqs if 'tawk' in u))
    print('tawk hosts contacted:', tawk)
    print('CSP violations:', len(viol)); [print('  ', v) for v in viol[:10]]
    b.close()
