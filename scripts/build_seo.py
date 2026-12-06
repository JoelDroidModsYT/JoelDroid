#!/usr/bin/env python3
"""JoelDroid Mods - SEO automatico.
Por cada juego de games.json crea /mod/<slug>/index.html = COPIA DE TU index.html con titulo/descripcion/canonical
en ingles y un bloque de contenido del juego en el HTML. Google lo ve completo; el usuario que hace clic entra
directo a tu index con la ficha del juego abierta (sin paginas intermedias). Tambien regenera sitemap.xml y la lista
de enlaces del index.   Uso: python scripts/build_seo.py [--input games.json]"""
import time, argparse, base64, hashlib, html, json, os, re, shutil, sys, unicodedata, urllib.request
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://joeldroidmods.com"
GAMES_GIST_ID = "5981d391897fe461dc5ac9ba7303b8f2"
ROOT = Path(__file__).resolve().parent.parent
MOD_DIR = ROOT / "mod"
INDEX = ROOT / "index.html"
CACHE_FILE = ROOT / "seo" / "translations.json"
MARK = "<!-- generated:build_seo -->"
E = html.escape

def http_get(url, token=None):
    h = {"User-Agent": "joeldroid-seo-build", "Accept": "application/vnd.github+json"}
    if token: h["Authorization"] = "Bearer " + token
    with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=60) as r:
        return r.read().decode("utf-8")

def load_games(path=None):
    if path:
        raw = Path(path).read_text(encoding="utf-8")
    else:
        raw = None
        try:  # el Gist es publico: SIN token (el token de Actions da 403 en gists)
            f = json.loads(http_get("https://api.github.com/gists/" + GAMES_GIST_ID))["files"]["games.json"]
            raw = http_get(f["raw_url"]) if f.get("truncated") else f["content"]
        except Exception as e:
            print("  [aviso] API de gists fallo, uso la URL raw:", e, file=sys.stderr)
        if raw is None:  # respaldo: la misma URL que usa tu index
            raw = http_get(f"https://gist.githubusercontent.com/JoelDroidModsYT/{GAMES_GIST_ID}/raw/games.json?v={int(time.time())}")
    d = json.loads(raw); return d["games"] if isinstance(d, dict) else d

# ---- slug: MISMO algoritmo que el index (_jdNormalizePublicSlug) + mapa fijo de ids ----
def app_slug(s):
    s = unicodedata.normalize("NFD", str(s or "")); s = re.sub(r"[\u0300-\u036f]", "", s)
    s = re.sub(r"\.html?$", "", s, flags=re.I); s = re.sub(r"-Mod$", "", s, flags=re.I); s = re.sub(r"\bMod\b$", "", s, flags=re.I)
    return re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower() or "mod"

def fixed_slug_map(index_html):
    m = re.search(r"JD_SLUG_MAP\s*=\s*\{(.*?)\}", index_html, re.S)
    return {v: k for k, v in re.findall(r"'([^']+)'\s*:\s*'([^']+)'", m.group(1))} if m else {}

def norm(t): return unicodedata.normalize("NFKD", str(t or "")).encode("ascii", "ignore").decode().lower()
def clean_name(n):
    n = re.sub(r"\b(mod\s*apk|mod\s*app|mod|apk)\b", "", str(n or ""), flags=re.I)
    return re.sub(r"\s{2,}", " ", n).strip(" -:|")

U = r"(ilimitad\w*|infinit\w*|unlimited)"
RULES = [
 (rf"(dinero|plata|efectivo|cash|money)\W+{U}|{U}\W+(dinero|plata|efectivo|cash|money)", "Unlimited Money"),
 (rf"(monedas?|coins?)\W+{U}|{U}\W+(monedas?|coins?)", "Unlimited Coins"),
 (rf"(gemas?|diamantes?|gems?|diamonds?)\W+{U}|{U}\W+(gemas?|diamantes?|gems?|diamonds?)", "Unlimited Gems"),
 (rf"(oro|gold)\W+{U}|{U}\W+(oro|gold)", "Unlimited Gold"),
 (rf"(combustible|gasolina|fuel)\W+{U}|{U}\W+(combustible|gasolina|fuel)", "Unlimited Fuel"),
 (rf"nitro\W+{U}|{U}\W+nitro", "Unlimited Nitro"),
 (r"compras?\W+(gratis|gratuit\w*|ilimitad\w*|free)|free\W+(shopping|purchases?)", "Free Shopping"),
 (r"mod menu|menu mod|menu de mod|menu\W+mod", "Mod Menu"),
 (r"sin (anuncios|publicidad|ads)|no ads|ad.?free", "No Ads"),
 (r"god mode|modo dios|vida\W+(infinita|ilimitada)|inmortal", "God Mode"),
 (r"(todo|todos|todas)\W.{0,25}desbloquead\w*|all unlocked|everything unlocked", "All Unlocked"),
 (r"premium", "Premium Unlocked")]
def detect_mods(*texts):
    t = norm(" . ".join(str(x or "") for x in texts)); f = [l for rx, l in RULES if re.search(rx, t)]
    return f or (["Unlimited Resources"] if re.search(r"ilimitad|infinit|unlimited", t) else [])
def join_labels(labels, limit=2):
    labels = labels[:limit]; unl = [l[10:] for l in labels if l.startswith("Unlimited ")]
    rest = [l for l in labels if not l.startswith("Unlimited ")]
    return " & ".join((["Unlimited " + " & ".join(unl)] if unl else []) + rest)
def make_title(name, ver, kw):
    v = f" v{ver}" if ver else ""; k = f" ({kw})" if kw else ""
    for t in (f"{name} MOD APK{v}{k} - Download Android", f"{name} MOD APK{v}{k}", f"{name} MOD APK{k}", f"{name} MOD APK"):
        if len(t) <= 62: return t
    return f"{name} MOD APK"
def clip(t, n):
    t = re.sub(r"\s+", " ", t).strip()
    return t if len(t) <= n else t[: n - 1].rsplit(" ", 1)[0].rstrip(",.;:- ") + "…"

_cache = json.loads(CACHE_FILE.read_text("utf-8")) if CACHE_FILE.exists() else {}
_tr = None
def to_english(text):
    text = (text or "").strip()
    if not text: return ""
    key = hashlib.sha1(text.encode()).hexdigest()
    if key in _cache: return _cache[key]
    global _tr
    try:
        if _tr is None:
            from deep_translator import GoogleTranslator
            _tr = GoogleTranslator(source="auto", target="en")
        res = "".join(_tr.translate(p[:4500]) if p.strip() else p for p in re.split(r"(\n+)", text)).strip()
        if res: _cache[key] = res
        return res
    except Exception as e:
        print("  [aviso] traduccion no disponible:", e, file=sys.stderr); return ""

def save_image(src, dest_base):
    if not src: return ""
    m = re.match(r"data:image/(png|jpe?g|webp|gif);base64,(.+)$", src, re.S)
    if not m: return src if src.startswith("http") else ""
    path = dest_base.with_suffix("." + {"jpeg": "jpg"}.get(m.group(1), m.group(1))); data = base64.b64decode(m.group(2))
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists() or path.read_bytes() != data: path.write_bytes(data)
    return f"{SITE}/mod/{path.parent.name}/{path.name}"

def iso(ts):
    try: return datetime.fromtimestamp(int(ts) / 1000, tz=timezone.utc).strftime("%Y-%m-%d")
    except Exception: return ""
def nice(ts):
    try: return datetime.fromtimestamp(int(ts) / 1000, tz=timezone.utc).strftime("%B %-d, %Y")
    except Exception: return ""
def write_if_changed(p, text):
    if not p.exists() or p.read_text("utf-8") != text: p.write_text(text, encoding="utf-8")

SEO_CSS = ("#jd-seo-game{max-width:860px;margin:40px auto;padding:20px 18px;line-height:1.65;font-size:15px;color:inherit}"
 "#jd-seo-game h2{font-size:1.25rem;margin:0 0 10px}#jd-seo-game h3{font-size:1.05rem;margin:18px 0 6px}"
 "#jd-seo-game table{width:100%;border-collapse:collapse;margin:10px 0}#jd-seo-game td{padding:7px 8px;border-bottom:1px solid rgba(128,128,128,.25)}"
 "#jd-seo-game td:first-child{opacity:.7;width:36%}#jd-seo-game .shots{display:flex;gap:10px;overflow-x:auto}"
 "#jd-seo-game .shots img{height:220px;width:auto;border-radius:10px}#jd-seo-game a{color:#60a5fa}")

def set_meta(h, attr, key, value):
    pat = re.compile(rf'<meta\s+{attr}="{re.escape(key)}"\s+content="[^"]*"\s*/?>', re.I)
    tag = f'<meta {attr}="{key}" content="{E(value, quote=True)}">'
    return pat.sub(lambda m: tag, h, count=1) if pat.search(h) else h.replace("</head>", tag + "</head>", 1)

def build(games):
    tpl = INDEX.read_text("utf-8")
    for need in ("<!-- RECOMMENDED GAMES SECTION -->", "<meta charset=\"UTF-8\">", "<!--JD-SEO-LINKS-->", "<!--/JD-SEO-LINKS-->", "</body>", "</head>"):
        if need not in tpl: sys.exit(f"index.html no contiene {need!r}: no se toca nada")
    fixed, items, seen = fixed_slug_map(tpl), [], set()
    for g in games:
        raw = str(g.get("name") or g.get("nombre") or "").strip()
        if not raw or g.get("visible") is False: continue
        slug = app_slug(g.get("slug") or g.get("nombre_url") or g.get("urlSlug") or raw)  # igual que el index: sale del NOMBRE actual
        if slug in seen:
            print(f"  [aviso] '{raw}' repite la direccion '{slug}': sin pagina propia (el index no la distingue)", file=sys.stderr); continue
        seen.add(slug); g["_slug"], g["_name"] = slug, clean_name(raw) or raw; items.append(g)
    if not items: sys.exit("games.json sin juegos: no se toca nada (proteccion)")
    items.sort(key=lambda g: (-(g.get("timestamp") or 0), g["_name"]))

    info, pages = {}, {}
    for g in items:
        d = MOD_DIR / g["_slug"]
        icon = save_image(g.get("thumb"), d / "icon")
        shots = [u for u in (save_image(s, d / f"screenshot-{i+1}") for i, s in enumerate((g.get("screenshots") or [])[:4])) if u]
        info[g["_slug"]] = (icon, shots)

    # enlaces rastreables en el index (Google descubre cada juego por enlaces normales)
    links = ('<nav id="jd-seo-links" lang="en" aria-label="Android MOD APK games"><details><summary>Browse all ' + str(len(items)) + ' Android MOD APK games</summary><ul>' +
             "".join(f'<li><a href="/mod/{g["_slug"]}/">{E(g["_name"])}</a></li>' for g in items) + "</ul></details></nav>")
    tpl = re.sub(r"<!--JD-SEO-LINKS-->.*?<!--/JD-SEO-LINKS-->", lambda m: "<!--JD-SEO-LINKS-->\n" + links + "\n<!--/JD-SEO-LINKS-->", tpl, flags=re.S)
    write_if_changed(INDEX, tpl)

    for g in items:
        slug, name = g["_slug"], g["_name"]; icon, shots = info[slug]
        ver, size = str(g.get("ver") or "").strip().lstrip("vV"), str(g.get("size") or "").strip()
        desc_es, feats_es = g.get("description") or "", g.get("features") or []
        mods = detect_mods(desc_es, " ".join(map(str, feats_es)), g.get("modBadgeText"), g.get("name"))
        kw = join_labels(mods); title = make_title(name, ver, kw); url = f"{SITE}/mod/{slug}/"
        about = to_english(desc_es); feats = [t for t in (to_english(str(f)) for f in feats_es) if t]
        meta = clip(f"Download {name} MOD APK{' v'+ver if ver else ''} for Android" + (f" with {kw}" if kw else "") + (f". File size {size}." if size else ".") + " Free and updated.", 155)
        img = (shots[0] if shots else icon) or f"{SITE}/og-cover.jpg"
        rows = [("Game", name), ("Platform", "Android"), ("Version", ver), ("Size", size), ("MOD features", ", ".join(dict.fromkeys(mods + feats)) or "Modified version"), ("Last update", g.get("lastUpdate") or iso(g.get("timestamp")))]
        lis = "".join(f"<li>{E(x)}</li>" for x in dict.fromkeys(mods + feats))
        rel = "".join(f'<li><a href="/mod/{x["_slug"]}/">{E(x["_name"])} MOD APK</a></li>' for x in [y for y in items if y is not g][:8])
        chips = "".join(f'<span class="mod-tag">{E(x)}</span>' for x in dict.fromkeys(mods + feats))
        specs = "".join(f'<div class="jd-seo-spec"><small>{k}</small><b>{E(v)}</b></div>' for k, v in (("Version", ver), ("Size", size), ("Platform", "Android"), ("Updated", nice(g.get("timestamp")) or g.get("lastUpdate") or "")) if v)
        H = lambda icon, txt: f'<h4 class="text-[13px] font-black uppercase flex items-center gap-2"><i data-lucide="{icon}" class="w-4 h-4 text-blue-500"></i><span>{txt}</span></h4>'
        block = (f'<!--JD-SEO-GAME--><section id="jd-seo-game" lang="en" class="px-6 mt-10 space-y-4">{H("download-cloud", E(name) + " MOD APK - download guide")}'
                 + f'<div class="desc-premium-box"><p class="text-xs leading-relaxed opacity-80 font-medium">'
                 + (E(about) if about else f'Download {E(name)} MOD APK{(" v"+E(ver)) if ver else ""} for Android{(" with "+E(kw)) if kw else ""}.') + '</p></div>'
                 + (f'<div class="flex flex-wrap gap-2">{chips}</div>' if chips else "") + (f'<div class="jd-seo-specs">{specs}</div>' if specs else "")
                 + H("list-checks", f"How to install {E(name)} MOD APK")
                 + '<ol class="jd-seo-steps"><li>Download the APK with the buttons on this page.</li><li>Allow installs from your browser or file manager in Android settings.</li><li>Open the downloaded file and tap Install.</li><li>If the original game is installed, uninstall it first to avoid conflicts.</li></ol></section>')
        ld = json.dumps({"@context": "https://schema.org", "@graph": [
            {"@type": "WebPage", "@id": url, "url": url, "name": title, "description": meta, "inLanguage": "en", "primaryImageOfPage": {"@type": "ImageObject", "url": img}, **({"dateModified": iso(g.get("timestamp"))} if iso(g.get("timestamp")) else {})},
            {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": f"{name} MOD APK", "item": url}]}]}, ensure_ascii=False)
        h = tpl
        h = re.sub(r"<title>.*?</title>", lambda m: f"<title>{E(title)}</title>", h, count=1, flags=re.S)
        h = set_meta(h, "name", "description", meta)
        h = re.sub(r'(<link id="jd-canonical" rel="canonical" href=")[^"]*(">)', lambda m: m.group(1) + url + m.group(2), h, count=1)
        for k, v in (("og:title", title), ("og:description", meta), ("og:url", url), ("og:image", img)): h = set_meta(h, "property", k, v)
        for k, v in (("twitter:title", title), ("twitter:description", meta), ("twitter:image", img)): h = set_meta(h, "name", k, v)
        h = re.sub(r'<meta property="og:image:(width|height)"[^>]*>', "", h)
        h = re.sub(r'<link rel="alternate" hreflang=[^>]*>', "", h)
        boot = (f'{MARK}<script>window.__JD_SEO={json.dumps({"title": title, "desc": meta}, ensure_ascii=False)};'
                f'try{{history.replaceState(null,"","/?mod={slug}")}}catch(e){{}}</script>')  # la URL pasa a /?mod=slug ANTES de cargar nada: rutas, CSS y app funcionan igual que en la raiz
        h = h.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">' + boot, 1)
        ANCH = "<!-- RECOMMENDED GAMES SECTION -->"
        if ANCH not in h: sys.exit("index.html no contiene la zona 'RECOMMENDED GAMES SECTION': no se toca nada")
        h = h.replace(ANCH, block + ANCH, 1)
        h = h.replace("</body>", f'<script type="application/ld+json" id="jd-seo-ld">{ld}</script></body>', 1)
        out = MOD_DIR / slug / "index.html"; out.parent.mkdir(parents=True, exist_ok=True); write_if_changed(out, h)
        pages[slug] = (h, str(g.get("id")))

    keep = set(seen)
    id2slug = {v[1]: k for k, v in pages.items()}
    for gid, alias in fixed.items():  # fixed = {id del juego: direccion vieja} (tabla JD_SLUG_MAP del index)
        if alias in seen or gid not in id2slug: continue
        h0 = pages[id2slug[gid]][0]; new_slug = id2slug[gid]
        h1 = h0.replace(f'history.replaceState(null,"","/?mod={new_slug}")', f'history.replaceState(null,"","/?mod={alias}")', 1)
        d = MOD_DIR / alias / "index.html"; d.parent.mkdir(parents=True, exist_ok=True); write_if_changed(d, h1); keep.add(alias)
    write_if_changed(MOD_DIR / "slugs.json", json.dumps(sorted(seen)))
    old_hub = MOD_DIR / "index.html"
    if old_hub.exists() and MARK in old_hub.read_text("utf-8")[:200]: old_hub.unlink()
    for d in MOD_DIR.iterdir():
        f = d / "index.html"
        if d.is_dir() and d.name not in keep and f.exists() and MARK in f.read_text("utf-8")[:6000]: shutil.rmtree(d)

    urls = [(SITE + "/", iso(items[0].get("timestamp")))] + [(f"{SITE}/mod/{g['_slug']}/", iso(g.get("timestamp"))) for g in items]
    write_if_changed(ROOT / "sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(
        f"  <url><loc>{E(u)}</loc>" + (f"<lastmod>{m}</lastmod>" if m else "") + "</url>\n" for u, m in urls) + "</urlset>\n")
    CACHE_FILE.parent.mkdir(exist_ok=True); write_if_changed(CACHE_FILE, json.dumps(_cache, ensure_ascii=False, indent=1))
    print(f"OK: {len(items)} juegos -> /mod/<slug>/ + sitemap.xml ({len(urls)} URLs)")

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--input"); build(load_games(ap.parse_args().input))
