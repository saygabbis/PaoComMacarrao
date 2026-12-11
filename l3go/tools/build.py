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
BOSS_ARENA = [
    "oooooooooooooooooooooo",
    "o....................o",
    "o..c..............c..o",
    "o.........B..........o",
    "o....##........##....o",
    "o....##........##....o",
    "o....................o",
    "o..........P.........o",
    "o....................o",
    "o....##........##....o",
    "o....##........##....o",
    "o..h..............h..o",
    "o....................o",
    "o.........21.........o",
    "o....................o",
    "oooooooooooooooooooooo",
]
LEVELS = [
    {"name": "Fase 1 · O Labirinto do Sanduíche", "theme": 0, "map": trim(lv["FASE 1"])},
    {"name": "Fase 2 · O Porão do Mal", "theme": 1, "map": trim(lv["FASE 2"])},
    {"name": "Fase 3 · A Oficina dos Foguetes", "theme": 2, "map": trim(lv["FASE 3"])},
    {"name": "Fase 4 · A Despensa Apimentada", "theme": 3, "map": trim(lv["FASE 4"])},
    {"name": "Fase 5 · A Sala de Jantar Assombrada", "theme": 4, "map": trim(lv["fase5"])},
    {"name": "Final · A Chapa do Anburgão", "theme": 5, "map": BOSS_ARENA},
]
src = open(P('src', 'template.html'), encoding='utf-8').read().replace('__LEVELS__', json.dumps(LEVELS, ensure_ascii=False))

os.makedirs(P('dist', 'artifact'), exist_ok=True)
open(P('dist', 'artifact', 'index.html'), 'w', encoding='utf-8').write(src)

CDN = '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
FONTS = re.compile(r'<link rel="preconnect" href="https://fonts.googleapis.com">\s*<link href="https://fonts.googleapis.com/[^"]+" rel="stylesheet">')
LOCAL_FONTS = """<style>
@font-face{font-family:'Oswald';src:url(fonts/oswald-latin-500-normal.woff2) format('woff2');font-weight:500;font-display:swap}
@font-face{font-family:'Oswald';src:url(fonts/oswald-latin-600-normal.woff2) format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Oswald';src:url(fonts/oswald-latin-700-normal.woff2) format('woff2');font-weight:700;font-display:swap}
@font-face{font-family:'Nunito';src:url(fonts/nunito-latin-600-normal.woff2) format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Nunito';src:url(fonts/nunito-latin-800-normal.woff2) format('woff2');font-weight:800;font-display:swap}
</style>"""
assert src.count(CDN) == 1 and FONTS.search(src)
off = FONTS.sub(lambda m: LOCAL_FONTS, src).replace(CDN, '<script src="vendor/three.min.js"></script>')
open(P('www', 'index.html'), 'w', encoding='utf-8').write(off)
print('ok:', len(src), 'bytes (artifact),', len(off), 'bytes (offline)')
