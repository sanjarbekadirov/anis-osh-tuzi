#!/usr/bin/env python3
"""Sahifalarga o'zbekcha matn, menyu va footer'ni oldindan yozib qo'yadi (Google va birinchi ochilish uchun).

Ishga tushirish (sayt papkasida):  python3 tools/build.py
Qachon: i18n*.js, site-config.js yoki layout.js o'zgargandan keyin, commit'dan oldin.
Hech narsa o'rnatish shart emas (macOS'dagi JavaScript ishlatiladi). HTML'dagi bu matnlarni qo'lda tahrirlamang.
"""
import glob, html, json, os, re, subprocess, sys, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
JXA = r'''
function run(argv) {
  function read(p){ return ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p, 4, null)); }
  var window = {};
  ["data/site-config.js","assets/js/i18n.js","assets/js/i18n-pages.js"].forEach(function(p){ (new Function("window", read(p)))(window); });
  var layout = read("assets/js/layout.js"), out = {};
  argv.forEach(function(page){
    var parts = {};
    var main = { insertAdjacentHTML: function(w,h){ parts.bottom = h; } };
    var document = { body: { getAttribute: function(){ return page; }, insertAdjacentHTML: function(w,h){ parts.top = h; } },
                     getElementById: function(id){ return id === "main" ? main : null; } };
    (new Function("window","document", layout))(window, document);
    out[page] = parts;
  });
  return JSON.stringify({ t: window.I18N.uz, cfg: window.SITE_CONFIG, layout: out });
}'''
files = sorted(glob.glob("*.html"))
pages = {f: re.search(r'<body data-page="([^"]+)"', open(f).read()).group(1) for f in files}
r = subprocess.run(["osascript", "-l", "JavaScript", "-e", JXA, *sorted(set(pages.values()))], capture_output=True, text=True)
if r.returncode: sys.exit(r.stderr)
D = json.loads(r.stdout); T = D["t"]; missing = set()

def cfg(path):
    v = D["cfg"]
    for k in path.split("."): v = (v or {}).get(k)
    return (v.get("uz") if isinstance(v, dict) else v) or ""
def text(key, raw=False):
    v = T.get(key)
    if not isinstance(v, str): missing.add(key); return ""
    return v if raw else html.escape(v, quote=False)
def attr(tag, name, val):
    val = html.escape(val, quote=True)
    if re.search(r'\s' + name + r'="', tag): return re.sub(r'(\s' + name + r'=")[^"]*"', lambda m: m[1] + val + '"', tag, count=1)
    return re.sub(r'\s*(/?)>$', lambda m: f' {name}="{val}"{m[1]}>', tag)

def fill(s):
    def inner(attr_name, value):
        rx = re.compile(r'(<([a-z0-9]+)\b[^>]*\b' + attr_name + r'="([^"]+)"[^>]*>)(.*?)(</\2>)', re.S)
        return lambda s: rx.sub(lambda m: m[1] + value(m[3]) + m[5], s)
    s = inner("data-i18n", text)(s)
    s = inner("data-i18n-html", lambda k: text(k, True))(s)
    s = inner("data-cfg", lambda k: html.escape(cfg(k), quote=False))(s)
    s = re.sub(r'<[a-z0-9]+\b[^>]*\bdata-i18n-aria="([^"]+)"[^>]*>', lambda m: attr(m[0], "aria-label", T.get(m[1], "")), s)
    s = re.sub(r'<[a-z0-9]+\b[^>]*\bdata-i18n-alt="([^"]+)"[^>]*>', lambda m: attr(m[0], "alt", T.get(m[1], "")), s)
    return s

# Sayt manzili faqat site-config.js'dagi `siteUrl`da yoziladi; quyidagisi uni hamma joyga tarqatadi.
site = D["cfg"].get("siteUrl") or ""
if not re.fullmatch(r"https://[^/\s\"]+/([^\s\"]*/)?", site): sys.exit("siteUrl https:// bilan boshlanib, / bilan tugashi kerak: " + site)
old = re.search(r'<link rel="canonical" href="([^"]+)"', open("index.html").read()).group(1)
staging = "github.io/" in site   # sinov manzili: Google'ga ko'rsatilmaydi
NOINDEX = '<meta name="robots" content="noindex">\n'
def move(path, change):
    a = open(path).read(); b = change(a)
    if a != b: open(path, "w").write(b)
for f in ("sitemap.xml", "robots.txt"): move(f, lambda a: a.replace(old, site))
origin = "/".join(site.split("/")[:3])
origins = origin if staging or "//www." in origin else origin + "," + origin.replace("//", "//www.")
move("cloudflare-worker/wrangler.toml", lambda a: re.sub(r'(?m)^ALLOWED_ORIGIN = ".*"', f'ALLOWED_ORIGIN = "{origins}"', a))

ver = time.strftime("%Y%m%d%H%M")
for f, page in pages.items():
    s = open(f).read(); L = D["layout"][page]
    s = re.sub(r'<!--layout:(top|bottom)-->.*?<!--/layout:\1-->\n?', '', s, flags=re.S)
    s = re.sub(r'(<body data-page="[^"]+">\n)', lambda m: m[1] + "<!--layout:top-->" + L["top"] + "<!--/layout:top-->\n", s, count=1)
    s = s.replace("</main>\n", "</main>\n<!--layout:bottom-->" + L["bottom"] + "<!--/layout:bottom-->\n", 1)
    s = re.sub(r'\?v=\d+', '?v=' + ver, fill(s)).replace(old, site).replace(NOINDEX, "")
    if staging: s = s.replace('<link rel="canonical"', NOINDEX + '<link rel="canonical"', 1)
    open(f, "w").write(s)
    body = re.sub(r'<[^>]+>', ' ', re.search(r'<main.*?</main>', s, re.S)[0])
    print(f"{f:24} matn: {len(' '.join(body.split())):5} belgi")
print("Manzil:", site, "(sinov, Google'dan yashirilgan)" if staging else "(ommaga ochiq)")
if missing: print("TARJIMASI YO'Q:", ", ".join(sorted(missing)))
