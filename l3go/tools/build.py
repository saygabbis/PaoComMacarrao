#!/usr/bin/env python3
"""Monta o jogo a partir de src/.
Gera:
  dist/artifact/index.html  -> versão de um arquivo só (three.js e fontes pela internet), a que vai pro link do Claude
  www/index.html            -> versão offline (three.js e fontes locais), usada pelo Electron (.exe) e Capacitor (.apk)
Uso: python3 tools/build.py
"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)

lv = json.load(open(P('src', 'levels-original.json'), encoding='utf-8'))
def trim(rows):
    while rows and set(rows[-1]) <= {'.'}: rows = rows[:-1]
    w = max(len(r.rstrip('.')) for r in rows)
    return [r[:w] for r in rows]
LEVELS = [
    {"name": "Fase 1 · O Labirinto do Sanduíche", "floor": 0xfff1a8, "map": trim(lv["FASE 1"])},
    {"name": "Fase 2 · O Corredor do Mal", "floor": 0xbfe6ff, "map": trim(lv["FASE 2"])},
    {"name": "Fase 3 · O Salão dos Foguetes", "floor": 0xe6d6ff, "map": trim(lv["FASE 3"])},
]
src = open(P('src', 'template.html'), encoding='utf-8').read().replace('__LEVELS__', json.dumps(LEVELS, ensure_ascii=False))

os.makedirs(P('dist', 'artifact'), exist_ok=True)
open(P('dist', 'artifact', 'index.html'), 'w', encoding='utf-8').write(src)

CDN = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
FONTS = re.compile(r'<link rel="preconnect" href="https://fonts.googleapis.com">\s*<link href="https://fonts.googleapis.com/[^"]+" rel="stylesheet">')
LOCAL_FONTS = """<style>
@font-face{font-family:'Lilita One';src:url(fonts/lilita-one-latin-400-normal.woff2) format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:'Nunito';src:url(fonts/nunito-latin-600-normal.woff2) format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Nunito';src:url(fonts/nunito-latin-800-normal.woff2) format('woff2');font-weight:800;font-display:swap}
</style>"""
assert src.count(CDN) == 1 and FONTS.search(src)
off = FONTS.sub(lambda m: LOCAL_FONTS, src).replace(CDN, '<script src="vendor/three.min.js"></script>')
open(P('www', 'index.html'), 'w', encoding='utf-8').write(off)
print('ok:', len(src), 'bytes (artifact),', len(off), 'bytes (offline)')
