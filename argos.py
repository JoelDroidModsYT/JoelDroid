"""Traductor 100% gratuito (Argos Translate) que corre dentro de GitHub Actions.
Uso: argos.py work.json out.json DEADLINE_EPOCH CACHE_ES_EN.json
work.json = {"names":[...], "lang":"pt", "items":["texto es", ...]}  ->  out.json = ["traducción"|null, ...]
es -> en (puente) y luego en -> idioma. Los {marcadores} y nombres de juegos se protegen con fichas;
si una ficha se pierde, esa traducción se descarta (null) y el sitio muestra el original.
Si no hay modelo para el idioma, devuelve todo null (no rompe nada). Respeta el tiempo límite."""
import json, re, sys, time, os
# PyTorch 2.6+ bloquea cargar modelos antiguos de Argos/Stanza (separador de frases). Son los modelos oficiales de Argos: se permite.
os.environ['TORCH_FORCE_NO_WEIGHTS_ONLY_LOAD'] = '1'
import argostranslate.package as pkg
import argostranslate.translate as tr

work = json.load(open(sys.argv[1], encoding='utf-8'))
deadline = float(sys.argv[3]); cache_path = sys.argv[4]
names = sorted([n for n in work.get('names', []) if len(n) > 2], key=len, reverse=True)
lang = work['lang']; items = work['items']
code = {'zh-CN': 'zh'}.get(lang, lang)

def have(a, b):
    for l in tr.get_installed_languages():
        if l.code == a:
            for t in l.translations_from:
                if t.to_lang.code == b: return True
    return False

def need(a, b):
    if have(a, b): return True
    try:
        pkg.update_package_index()
        for p in pkg.get_available_packages():
            if p.from_code == a and p.to_code == b:
                pkg.install_from_path(p.download()); return have(a, b)
    except Exception as e:
        print('modelo', a, b, 'error', e, flush=True)
    return False

def protect(s):
    toks = []
    def keep(m):
        toks.append(m.group(0)); return f'ZQX{len(toks)-1}QZ'
    s = re.sub(r'\{[a-zA-Z]+\}', keep, s)
    for n in names: s = re.sub(re.escape(n), keep, s)
    return s, toks

def restore(s, toks):
    for i, t in enumerate(toks):
        pat = re.compile(rf'Z\s*Q\s*X\s*{i}\s*Q\s*Z')
        if not pat.search(s): return None
        s = pat.sub(lambda m: t, s)
    return None if re.search(r'ZQX\d', s) else s

try: cache = json.load(open(cache_path, encoding='utf-8'))
except Exception: cache = {}

res = [None] * len(items)
if not need('es', 'en'):
    print('sin modelo es->en'); json.dump(res, open(sys.argv[2], 'w', encoding='utf-8')); sys.exit(0)
if code != 'en' and not need('en', code):
    print(f'AVISO: Argos no tiene modelo para "{lang}"; se queda en español'); json.dump(res, open(sys.argv[2], 'w', encoding='utf-8')); sys.exit(0)

for i, s in enumerate(items):
    if time.time() > deadline: print('tiempo agotado, el resto queda para la próxima ejecución'); break
    try:
        p, toks = protect(s)
        if s not in cache:
            cache[s] = tr.translate(p, 'es', 'en')
        t = cache[s] if code == 'en' else tr.translate(cache[s], 'en', code)
        res[i] = restore(t, toks) if code != 'en' else restore(t, toks)
    except Exception as e:
        res[i] = None
    if i % 25 == 0:
        print(f'{lang} {i}/{len(items)}', flush=True)
        json.dump(cache, open(cache_path, 'w', encoding='utf-8'))
json.dump(cache, open(cache_path, 'w', encoding='utf-8'))
json.dump(res, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
print(f'{lang}: {sum(1 for x in res if x)}/{len(items)} ok')
