/* JoelDroid — robot de traducción (corre en GitHub Actions)
   1) Lee games.json del Gist público y extrae los TEXTOS traducibles (nunca el nombre del juego).
   2) Extrae los textos de la interfaz de index.html y descarga.html.
   3) Traduce SOLO lo que falta (o cambió) a cada idioma y guarda:
        i18n/ui/<idioma>.json      i18n/games/<idioma>.json
      La clave es el texto en español (espacios normalizados). Si corriges una traducción a mano en
      esos archivos, el robot NUNCA la sobrescribe (solo rellena claves que faltan).
   Variables: GOOGLE_TRANSLATE_KEY (secreto) · GIST_ID · FAKE=1 (prueba sin servicio de traducción) */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import os from 'node:os';

const ROOT = process.env.SITE_ROOT || process.cwd();
const GIST_ID = process.env.GIST_ID || '5981d391897fe461dc5ac9ba7303b8f2';
const KEY = process.env.GOOGLE_TRANSLATE_KEY || '';
const FAKE = process.env.FAKE === '1';
const LANGS = (process.env.LANGS || 'en,pt,de,ru,zh-CN,ja,tr,hi,fr,id,vi,th').split(',');
const GAME_FIELDS = ['description', 'warningText', 'downloadButtonText1', 'downloadButtonText2', 'updateBadgeText', 'dlPageBtn1', 'dlPageBtn2'];
const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const hasText = s => /[A-Za-zÁÉÍÓÚáéíóúñÑ¿¡]{2,}/.test(s);
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); } catch { return d; } };
const writeJSON = (f, o) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), JSON.stringify(o) + '\n'); };

/* ── 1. textos de los juegos ── */
async function loadGames() {
  if (process.env.GAMES_FILE) return JSON.parse(fs.readFileSync(process.env.GAMES_FILE, 'utf8')).games || [];
  const urls = [
    `https://gist.githubusercontent.com/JoelDroidModsYT/${GIST_ID}/raw/games.json?t=${Date.now()}`,
    `https://gist.githubusercontent.com/${GIST_ID}/raw/games.json?t=${Date.now()}`
  ];
  let last = 'sin intentos';
  for (const u of urls) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'jd-translator' } });
      if (!r.ok) { last = 'Gist HTTP ' + r.status; continue; }
      const d = JSON.parse(await r.text()); return Array.isArray(d) ? d : (d.games || []);
    } catch (e) { last = e.message; }
  }
  throw new Error(last);
}
function gameStrings(games) {
  const out = new Set(); const names = new Set();
  for (const g of games) {
    if (g.name) names.add(String(g.name).trim());
    for (const f of GAME_FIELDS) { const v = norm(g[f]); if (v && hasText(v)) out.add(v); }
    for (const v of (Array.isArray(g.features) ? g.features : [])) { const n = norm(v); if (n && hasText(n)) out.add(n); }
  }
  return { strings: [...out], names: [...names].filter(n => n.length > 2) };
}

/* ── 2. textos de la interfaz (HTML estático) ── */
async function uiStrings() {
  const set = new Set(readJSON('i18n/source/ui.es.json', []));
  try {
    const { JSDOM } = await import('jsdom');
    for (const f of ['index.html', 'descarga.html']) {
      const p = path.join(ROOT, f); if (!fs.existsSync(p)) continue;
      const doc = new JSDOM(fs.readFileSync(p, 'utf8')).window.document;
      const w = doc.createTreeWalker(doc.body, 4);
      while (w.nextNode()) {
        const n = w.currentNode, pn = n.parentNode;
        if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(pn.nodeName)) continue;
        if (pn.closest('.notranslate,[data-notranslate],[translate="no"]')) continue;
        const v = norm(n.nodeValue);
        if (v && hasText(v) && !/^[\w.+-]+@[\w.-]+$/.test(v) && v.length < 1500) set.add(v);
      }
    }
  } catch (e) { console.warn('jsdom no disponible, se usa solo i18n/source/ui.es.json:', e.message); }
  /* comunicado del panel (opcional): siteConfig/main.announcement.text */
  try {
    const r = await fetch('https://firestore.googleapis.com/v1/projects/joeldroid-mods/databases/(default)/documents/siteConfig/main?key=AIzaSyD1-2HWci10K1klI7AqS-t1D0LfI_0FV9M');
    if (r.ok) { const d = await r.json(); const t = d?.fields?.announcement?.mapValue?.fields?.text?.stringValue; if (t && hasText(t)) set.add(norm(t)); }
  } catch {}
  return [...set];
}

/* ── 3. traducción ── */
const decode = s => s.replace(/<\/?span[^>]*>/gi, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* el nombre del juego y los {marcadores} no se traducen */
function protect(s, names) {
  let h = esc(s);
  h = h.replace(/\{[a-z]+\}/gi, m => `<span class="notranslate">${m}</span>`);
  for (const n of names) { const e = esc(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); h = h.replace(new RegExp(e, 'g'), m => `<span class="notranslate">${m}</span>`); }
  return h;
}
async function googleBatch(batch, lang, names) {
  const body = { q: batch.map(s => protect(s, names)), source: 'es', target: lang, format: 'html' };
  for (let a = 0; a < 4; a++) {
    const r = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.ok) { const j = await r.json(); return j.data.translations.map(t => decode(t.translatedText)); }
    if (r.status === 429 || r.status >= 500) { await new Promise(res => setTimeout(res, 2000 * (a + 1))); continue; }
    throw new Error(`Translate HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  }
  throw new Error('Translate: demasiados reintentos');
}
async function translateMissing(strings, lang, names) {
  if (FAKE) return strings.map(s => `[${lang}] ${s}`);
  const out = []; let i = 0;
  while (i < strings.length) {
    const batch = []; let chars = 0;
    while (i < strings.length && batch.length < 50 && chars + strings[i].length < 12000) { batch.push(strings[i]); chars += strings[i].length; i++; }
    if (!batch.length) batch.push(strings[i++]);
    out.push(...await googleBatch(batch, lang, names));
  }
  return out;
}

/* Proveedor GRATIS (por defecto): Argos Translate, corre en el propio GitHub Actions, sin clave ni límites.
   Si defines el secreto GOOGLE_TRANSLATE_KEY se usa Google (opcional, de pago). */
const T0 = Date.now();
const BUDGET_MS = (Number(process.env.BUDGET_MIN) || 300) * 60000;
const CACHE_EN = path.join(os.tmpdir(), 'jd-en-cache.json');
function argosOne(lang, missing, names) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jdarg-'));
  fs.writeFileSync(path.join(dir, 'work.json'), JSON.stringify({ names, lang, items: missing }));
  const deadline = Math.floor((T0 + BUDGET_MS) / 1000);
  const r = spawnSync('python3', [path.join(path.dirname(new URL(import.meta.url).pathname), 'argos.py'), path.join(dir, 'work.json'), path.join(dir, 'out.json'), String(deadline), CACHE_EN], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('Argos falló (código ' + r.status + ')');
  return JSON.parse(fs.readFileSync(path.join(dir, 'out.json'), 'utf8'));
}

async function main() {
  const provider = FAKE ? 'fake' : (KEY ? 'google' : 'argos');
  const games = await loadGames();
  if (!games.length) throw new Error('games.json vino vacío: no se toca nada');
  const { strings: gStr, names } = gameStrings(games);
  const uStr = await uiStrings();
  const DRY = process.argv.includes('--dry');
  if (!DRY) { writeJSON('i18n/source/ui.es.json', uStr); writeJSON('i18n/source/games.es.json', gStr); }
  console.log(`Proveedor: ${provider} · Juegos: ${games.length} · textos de juegos: ${gStr.length} · textos de interfaz: ${uStr.length}`);
  const plan = [];
  for (const kind of ['ui', 'games']) for (const lang of LANGS) {
    const src = kind === 'ui' ? uStr : gStr;
    const file = `i18n/${kind}/${lang}.json`; const cur = readJSON(file, {}); const next = {}; const missing = [];
    for (const s of src) { if (cur[s]) next[s] = cur[s]; else missing.push(s); }
    plan.push({ lang, kind, file, next, missing });
  }
  if (DRY) {
    const need = plan.some(p => p.missing.length);
    console.log(need ? 'Hay textos nuevos por traducir.' : 'Nada nuevo: no se traduce ni se instala nada.');
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `need=${need ? 1 : 0}\n`);
    return;
  }
  for (const p of plan) {
    if (p.missing.length) {
      if (Date.now() - T0 > BUDGET_MS) { console.log(`  ${p.lang}/${p.kind}: se deja para la próxima ejecución (tiempo agotado)`); writeJSON(p.file, p.next); continue; }
      try {
        let tr;
        if (provider === 'argos') tr = argosOne(p.lang, p.missing, names);
        else tr = await translateMissing(p.missing, p.lang, names);
        let ok = 0;
        p.missing.forEach((s, k) => { if (tr[k] && String(tr[k]).trim()) { p.next[s] = tr[k]; ok++; } });
        console.log(`  ${p.lang}/${p.kind}: ${ok}/${p.missing.length} traducidos`);
      } catch (e) { console.warn(`::warning::${p.lang}/${p.kind}: ${e.message}`); }
    }
    writeJSON(p.file, p.next);   /* se guarda al terminar cada idioma: nada se pierde si algo falla después */
  }
}
main().catch(e => { console.error('::error::' + e.message); process.exit(1); });
