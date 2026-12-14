"""Traductor 100% gratuito y sin límites (Argos Translate, corre dentro de GitHub Actions).
Entrada : work.json  -> {"names":[...], "items": {"pt":["texto es",...], "id":[...]}}
Salida  : out.json   -> {"pt":["traducción" | null, ...], ...}
es -> en se calcula una sola vez y luego en -> idioma (Argos usa inglés como puente).
Los {marcadores} y los nombres de juegos se protegen con fichas; si una ficha se pierde,
esa traducción se descarta (null) y el sitio muestra el texto original en vez de algo roto."""
import json, re, sys
import argostranslate.package as pkg
import argostranslate.translate as tr

work = json.load(open(sys.argv[1], encoding='utf-8'))
names = sorted([n for n in work.get('names', []) if len(n) > 2], key=len, reverse=True)
CODE = {'zh-CN': 'zh', 'en': 'en'}

def need(a, b):
    for l in tr.get_installed_languages():
        if l.code == a:
            for t in l.translations_from:
                if t.to_lang.code == b:
                    return
    pkg.update_package_index()
    for p in pkg.get_available_packages():
        if p.from_code == a and p.to_code == b:
            pkg.install_from_path(p.download()); return
    raise RuntimeError(f'sin modelo {a}->{b}')

def protect(s):
    toks = []
    def keep(m):
        toks.append(m.group(0)); return f'ZQX{len(toks)-1}QZ'
    s = re.sub(r'\{[a-zA-Z]+\}', keep, s)
    for n in names:
        s = re.sub(re.escape(n), keep, s)
    return s, toks

def restore(s, toks):
    for i, t in enumerate(toks):
        pat = re.compile(rf'Z\s*Q\s*X\s*{i}\s*Q\s*Z')
        if not pat.search(s): return None
        s = pat.sub(lambda m: t, s)
    return None if re.search(r'ZQX\d', s) else s

def run(text, a, b):
    return tr.translate(text, a, b)

need('es', 'en')
uniq = sorted({s for arr in work['items'].values() for s in arr})
prot = {s: protect(s) for s in uniq}
en = {}
for i, s in enumerate(uniq):
    en[s] = run(prot[s][0], 'es', 'en')
    if i % 50 == 0: print(f'es->en {i}/{len(uniq)}', flush=True)

out = {}
for lang, arr in work['items'].items():
    code = CODE.get(lang, lang)
    if code != 'en': need('en', code)
    res = []
    for s in arr:
        try:
            t = en[s] if code == 'en' else run(en[s], 'en', code)
            res.append(restore(t, prot[s][1]))
        except Exception as e:
            res.append(None)
    out[lang] = res
    print(f'{lang}: {sum(1 for x in res if x)}/{len(res)} ok', flush=True)
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
