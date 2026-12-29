#!/usr/bin/env python3
"""Smoke test headless do CFIS via Playwright (ativo no CI)."""
import functools, http.server, os, socketserver, sys, threading

PAGES = [
    '/index.html', '/formulas.html', '/listas.html', '/simulado.html',
    '/saiba-mais.html?mod=m0', '/lab-dados.html', '/votar.html',
    '/modulos/m0-metrologia.html', '/modulos/m8-atrito.html',
]

def start_server(root):
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)
    httpd = socketserver.TCPServer(('127.0.0.1', 0), h)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, httpd.server_address[1]

def main():
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print('[SKIP] Playwright não instalado localmente.')
        return 0
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    httpd, port = start_server(root)
    base = f'http://127.0.0.1:{port}'
    errs = []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page()
            perr, cerr = [], []
            pg.on('pageerror', lambda e: perr.append(str(e)))
            pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' else None)
            for path in PAGES:
                perr.clear(); cerr.clear()
                pg.goto(base + path, wait_until='domcontentloaded', timeout=20000)
                pg.wait_for_timeout(450)
                bad = [e for e in cerr if 'script.google.com' not in e and 'favicon' not in e]
                if perr or bad:
                    errs.append(f'{path}: page={perr} console={bad}')
                if path == '/modulos/m0-metrologia.html':
                    if pg.locator('.mc-opt-btn').count() < 80:
                        errs.append(f'{path}: expected >=80 .mc-opt-btn')
                    if pg.locator('.katex').count() < 5:
                        errs.append(f'{path}: expected KaTeX rendered')
                    pg.evaluate("document.documentElement.setAttribute('data-tema','escuro')")
                    pg.wait_for_timeout(120)
                if path == '/formulas.html' and pg.locator('.katex').count() < 10:
                    errs.append(f'{path}: expected KaTeX formulas')
            b.close()
    finally:
        httpd.shutdown()
    if errs:
        for e in errs: print(f'[FAIL] {e}')
        sys.exit(1)
    print(f'[OK] Smoke test Playwright passou em {len(PAGES)} páginas!')
    return 0

if __name__ == '__main__':
    sys.exit(main())
