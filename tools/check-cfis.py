#!/usr/bin/env python3
"""
Validador automatizado da CFIS (e CFIS2).
Verifica:
  1. Sintaxe JavaScript (node --check)
  2. Links/assets locais quebrados, IDs duplicados, img sem alt, target=_blank sem noopener
  3. Alinhamento 1:1 entre slides .conceito-slide e tópicos t1..tN em dados/saiba-mais/
  4. Integridade dos bancos de questões e chamadas de marca d'água nos simuladores
  5. Paridade estrutural opcional com o projeto irmão (--parity ../CFIS2)
  6. Paridade profunda da API pública window.CFIS (--deep)
"""
import argparse
import glob
import os
import re
import subprocess
import sys


def check_js_syntax(root):
    errors = []
    js_files = sorted(
        glob.glob(os.path.join(root, 'assets', 'js', '*.js'))
        + glob.glob(os.path.join(root, 'dados', '*.js'))
        + glob.glob(os.path.join(root, 'dados', 'saiba-mais', '*.js'))
        + glob.glob(os.path.join(root, 'sw.js'))
    )
    for f in js_files:
        proc = subprocess.run(['node', '--check', f], capture_output=True, text=True)
        if proc.returncode != 0:
            errors.append(f'JS syntax error in {os.path.relpath(f, root)}: {proc.stderr.strip()}')
    return len(js_files), errors


def check_html(root):
    errors = []
    html_files = sorted(
        glob.glob(os.path.join(root, '*.html'))
        + glob.glob(os.path.join(root, 'modulos', '*.html'))
    )
    for hf in html_files:
        rel = os.path.relpath(hf, root)
        base = os.path.dirname(hf)
        txt = open(hf, encoding='utf-8').read()

        for m in re.finditer(r'(?:src|href)=["\']([^"\'#]+)["\']', txt):
            url = m.group(1).strip()
            if not url or url.startswith(('mailto:', 'tel:', 'javascript:', 'data:', 'http://', 'https://', '//')):
                continue
            clean = url.split('?')[0]
            if '${' in clean or "'+" in clean or '"+' in clean:
                continue
            target = os.path.normpath(os.path.join(base, clean))
            if not os.path.exists(target):
                errors.append(f'Missing ref in {rel}: {url}')

        no_script = re.sub(r'<script\b[^>]*>.*?</script>', '', txt, flags=re.S | re.I)
        ids = re.findall(r'\bid=["\']([^"\']+)["\']', no_script)
        seen = {}
        for i in ids:
            seen[i] = seen.get(i, 0) + 1
        for k, v in seen.items():
            if v > 1:
                errors.append(f'Duplicate ID "{k}" in {rel} ({v}x)')

        for m in re.finditer(r'<img\b[^>]*>', no_script, flags=re.I):
            if 'alt=' not in m.group(0).lower():
                errors.append(f'Image missing alt in {rel}: {m.group(0)[:60]}')

        for m in re.finditer(r'<a\b[^>]*target=["\']_blank["\'][^>]*>', no_script, flags=re.I):
            if 'noopener' not in m.group(0).lower():
                errors.append(f'target=_blank without noopener in {rel}: {m.group(0)[:60]}')

    return len(html_files), errors


def check_modules(root):
    errors = []
    warnings = []
    mod_files = sorted(glob.glob(os.path.join(root, 'modulos', 'm*.html')))
    for mf in mod_files:
        name = os.path.basename(mf)
        m = re.match(r'^(m\d+)-', name)
        if not m:
            continue
        mid = m.group(1)
        txt = open(mf, encoding='utf-8').read()

        panel = re.search(r'<section[^>]*data-panel=["\']conceito["\'][^>]*>(.*?)</section>', txt, re.S)
        n_slides = len(re.findall(r'class=["\'][^"\']*\bconceito-slide\b', panel.group(1))) if panel else 0

        sm_file = os.path.join(root, 'dados', 'saiba-mais', f'{mid}.js')
        if os.path.exists(sm_file):
            sm_txt = open(sm_file, encoding='utf-8').read()
            sm_ids = re.findall(r'\bid\s*:\s*[\'"](t\d+)[\'"]', sm_txt)
            expected = [f't{k}' for k in range(1, n_slides + 1)]
            if sm_ids != expected:
                errors.append(f'{mid.upper()} Saiba Mais mismatch: expected {expected}, found {sm_ids}')
            if '<svg' not in sm_txt:
                warnings.append(f'{mid.upper()} Saiba Mais has no inline SVG illustrations')
        else:
            warnings.append(f'{mid.upper()} missing dados/saiba-mais/{mid}.js')

        q_file = os.path.join(root, 'dados', f'{mid}-questoes.js')
        if not os.path.exists(q_file):
            errors.append(f'{mid.upper()} missing dados/{mid}-questoes.js')

        lab_file = os.path.join(root, 'assets', 'js', f'{mid}-labs.js')
        if os.path.exists(lab_file):
            ltxt = open(lab_file, encoding='utf-8').read()
            if 'desenharMarcaDagua' not in ltxt:
                errors.append(f'{mid.upper()} lab missing desenharMarcaDagua call')
        else:
            warnings.append(f'{mid.upper()} missing assets/js/{mid}-labs.js')

        if 'cfis-modulo-pratica.js' not in txt:
            warnings.append(f'{mid.upper()} ({name}) does not reuse cfis-modulo-pratica.js')

    return len(mod_files), errors, warnings


def extract_cfis_api_keys(path):
    txt = open(path, encoding='utf-8').read()
    m = re.search(r'window\.CFIS\s*=\s*\{(.*?)\n  \};', txt, re.S)
    if not m:
        return set()
    return set(re.findall(r'^\s*([a-zA-Z0-9_]+)\s*:', m.group(1), re.M))


def check_parity(root, other_root, deep=False):
    shared = [
        'assets/css/cfis.css',
        'assets/css/cfis-extras.css',
        'assets/css/cfis-pitch.css',
        'assets/css/cfis-lightbox-guru.css',
        'assets/css/saiba-mais.css',
        'assets/js/cfis-core.js',
        'assets/js/cfis-lightbox.js',
        'assets/js/cfis-classroom.js',
        'assets/js/cfis-eleicao.js',
        'assets/js/cfis-formulas.js',
        'assets/js/cfis-guru.js',
        'assets/js/cfis-listas.js',
        'assets/js/cfis-modulo-pratica.js',
        'assets/js/cfis-pitch-lab.js',
        'assets/js/cfis-pitch-trilhas.js',
        'assets/js/cfis-progresso-ui.js',
        'assets/js/cfis-simulado.js',
        'assets/js/cfis-turmas.js',
        'assets/js/saiba-mais.js',
        'formulas.html',
        'listas.html',
        'pitch.html',
        'pitch-lab-dados.html',
        'pitch-trilhas.html',
        'saiba-mais.html',
        'simulado.html',
        'votar.html',
        'manifest.json',
        'sw.js',
        'tools/check-cfis.py',
        'tools/e2e-smoke.mjs',
        'tools/lab-smoke.mjs',
    ]
    missing = []
    diffs = []
    for s in shared:
        p1 = os.path.join(root, s)
        p2 = os.path.join(other_root, s)
        if os.path.exists(p1) and not os.path.exists(p2):
            missing.append(s)
        elif os.path.exists(p1) and os.path.exists(p2):
            l1 = len(open(p1, encoding='utf-8', errors='replace').readlines())
            l2 = len(open(p2, encoding='utf-8', errors='replace').readlines())
            if abs(l1 - l2) > 0:
                diffs.append(f'{s} (base={l1}L, other={l2}L)')

    api_diffs = []
    if deep:
        k1 = extract_cfis_api_keys(os.path.join(root, 'assets/js/cfis-core.js'))
        k2 = extract_cfis_api_keys(os.path.join(other_root, 'assets/js/cfis-core.js'))
        if k1 != k2:
            api_diffs.append(f'only in base: {sorted(k1 - k2)} | only in other: {sorted(k2 - k1)}')
        # Verifica paridade dos 3 CSS modulares ignorando apenas tokens de cor da marca
        def norm_brand_css(p):
            txt = open(p, encoding='utf-8').read()
            txt = re.sub(r'(--primary(?:-(?:hover|solid|solid-hover|soft|border))?\s*:\s*)[^;]+;', r'\1<BRAND>;', txt)
            txt = re.sub(r'(--sm-pri\s*:\s*)[^;]+;', r'\1<BRAND>;', txt)
            for pair in [
                ('#00526B', '#243E6E'), ('#003E52', '#1A2F54'),
                ('#0369A1', '#1E3A8A'), ('#38BDF8', '#93C5FD'),
                ('#7DD3FC', '#BFDBFE'), ('rgba(56, 189, 248,', 'rgba(147, 197, 253,'),
                ('rgba(56, 189, 248,', 'rgba(96, 165, 250,'), ('rgba(0, 82, 107,', 'rgba(36, 62, 110,'),
            ]:
                txt = txt.replace(pair[0], '<B>').replace(pair[1], '<B>')
            txt = re.sub(r'/\*.*?(?:CFIS(?: II)?).*?\*/', '/* <HDR> */', txt)
            return txt
        for css_rel in ('assets/css/cfis-extras.css', 'assets/css/cfis-pitch.css', 'assets/css/cfis-lightbox-guru.css'):
            e1 = os.path.join(root, css_rel)
            e2 = os.path.join(other_root, css_rel)
            if os.path.exists(e1) and os.path.exists(e2):
                if norm_brand_css(e1) != norm_brand_css(e2):
                    diffs.append(f'{css_rel} (conteúdo difere além dos tokens de marca)')
    return missing, diffs, api_diffs


def main():
    parser = argparse.ArgumentParser(description='Validador automatizado da CFIS')
    parser.add_argument('--root', default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    parser.add_argument('--parity', default='', help='Caminho para o projeto irmão CFIS2')
    parser.add_argument('--deep', action='store_true', help='Compara também as chaves da API window.CFIS')
    args = parser.parse_args()

    root = os.path.abspath(args.root)
    print(f'Validando: {root}')

    n_js, js_err = check_js_syntax(root)
    print(f'  JS verificados: {n_js} | erros: {len(js_err)}')

    n_html, html_err = check_html(root)
    print(f'  HTML verificados: {n_html} | erros: {len(html_err)}')

    n_mod, mod_err, mod_warn = check_modules(root)
    print(f'  Módulos verificados: {n_mod} | erros: {len(mod_err)} | avisos: {len(mod_warn)}')

    all_errors = js_err + html_err + mod_err
    for e in all_errors:
        print(f'  [ERRO] {e}')
    for w in mod_warn:
        print(f'  [AVISO] {w}')

    if args.parity:
        other = os.path.abspath(args.parity)
        print(f'\nParidade estrutural com: {other}')
        miss, diffs, api_diffs = check_parity(root, other, deep=args.deep)
        for m in miss:
            print(f'  [FALTANDO NO IRMÃO] {m}')
        for d in diffs:
            print(f'  [LINHAS DIFERENTES] {d}')
        for a in api_diffs:
            print(f'  [API DIVERGENTE] {a}')
        if not miss and not diffs and not api_diffs:
            print('  Paridade estrutural 100% alinhada.')
        if args.deep and not api_diffs:
            print('  API window.CFIS 100% idêntica.')

    if all_errors:
        sys.exit(1)
    print('\nOK — todas as verificações obrigatórias passaram.')


if __name__ == '__main__':
    main()
