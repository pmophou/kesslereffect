#!/usr/bin/env python3
"""Builds the language pages from src/template.html and js/i18n.js.

    python3 tools/build.py

Writes fr/index.html, en/index.html, de/index.html (all text written in the page, so
Google can read each language), the root index.html (sends visitors to their language)
and sitemap.xml. Edit the template or js/i18n.js, then run this again.
"""
import html, json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://kesslereffect.org"
LANGS = ["fr", "en", "de"]
OG_LOCALE = {"fr": "fr_FR", "en": "en_US", "de": "de_DE"}
TODAY = "2026-12-29"

# read the texts straight from js/i18n.js (single source of truth)
I18N = json.loads(subprocess.check_output(
    ["node", "-e", "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.I18N))",
     str(ROOT / "js" / "i18n.js")]))
template = (ROOT / "src" / "template.html").read_text()


def text(lang, key):
    v = I18N[lang].get(key, I18N["fr"].get(key))
    if v is None:
        raise SystemExit(f"missing text: {key}")
    return "".join(f"<p>{p}</p>" for p in v) if isinstance(v, list) else v


def attr(s):
    return html.escape(re.sub(r"<[^>]+>", "", s), quote=True)


def alternates(indent="  "):
    out = [f'{indent}<link rel="alternate" hreflang="{l}" href="{SITE}/{l}/">' for l in LANGS]
    out.append(f'{indent}<link rel="alternate" hreflang="x-default" href="{SITE}/">')
    return "\n".join(out)


def build(lang):
    s = template
    # 1. texts
    s, n = re.subn(r'(<(\w+)\b[^>]*\bdata-i18n="(\w+)"[^>]*>)(</\2>)',
                   lambda m: m.group(1) + text(lang, m.group(3)) + m.group(4), s)
    total = template.count('data-i18n="')
    left = [] if n == total else [f"{total - n} element(s) have text inside the template and were skipped"]
    s = re.sub(r'alt="" data-i18n-alt="(\w+)"', lambda m: f'alt="{attr(text(lang, m.group(1)))}" data-i18n-alt="{m.group(1)}"', s)
    s = re.sub(r'data-i18n-aria="(\w+)"', lambda m: f'aria-label="{attr(text(lang, m.group(1)))}"', s)
    # 2. head: language, title, description, share preview, canonical, other languages
    title, desc = attr(text(lang, "doc_title")), attr(text(lang, "meta_desc"))
    s = s.replace('<html lang="fr">', f'<html lang="{lang}">')
    s = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", s)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', s)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{title}">', s)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{desc}">\n  <meta property="og:locale" content="{OG_LOCALE[lang]}">', s)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{SITE}/{lang}/">', s)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{SITE}/{lang}/">\n' + alternates(), s)
    # 3. language links (current one marked) and file paths one folder up
    s = s.replace("{{LANG_UPPER}}", lang.upper())
    for l in LANGS:
        s = s.replace("{{LINK_%s}}" % l, f"../{l}/")
    s = re.sub(r'(<a href="\.\./%s/"[^>]*)>' % lang, r'\1 aria-current="page">', s)
    s = re.sub(r'(href|src|data-full)="(css|js|img|vendor|fonts)/', r'\1="../\2/', s)
    out = ROOT / lang / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(s)
    return n, left


ROOT_PAGE = f"""<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{attr(text("fr", "doc_title"))}</title>
  <meta name="description" content="{attr(text("fr", "meta_desc"))}">
  <meta name="theme-color" content="#000000">
  <link rel="icon" type="image/svg+xml" href="img/favicon.svg">
  <meta property="og:title" content="{attr(text("fr", "doc_title"))}">
  <meta property="og:description" content="{attr(text("fr", "meta_desc"))}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="{SITE}/img/share.jpg">
  <meta property="og:url" content="{SITE}/">
  <meta name="twitter:card" content="summary_large_image">
{alternates()}
  <style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#000;color:#a3afbd;font:17px system-ui,sans-serif}}a{{color:#4aa3ff;margin:0 .6em}}</style>
  <script>
    // send the visitor to their language: last choice on this device, otherwise the browser's language
    (function () {{
      var langs = ["fr", "en", "de"], saved = null;
      try {{ saved = localStorage.getItem("od_lang"); }} catch (e) {{}}
      var nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
      var l = langs.indexOf(saved) > -1 ? saved : (langs.indexOf(nav) > -1 ? nav : "fr");
      location.replace(l + "/" + (location.protocol === "file:" ? "index.html" : "") + location.hash);
    }})();
  </script>
</head>
<body>
  <p><a href="fr/">Français</a><a href="en/">English</a><a href="de/">Deutsch</a></p>
</body>
</html>
"""

SITEMAP_URL = """  <url>
    <loc>{site}/{l}/</loc>
    <lastmod>{today}</lastmod>
{alts}
  </url>"""


def sitemap():
    alts = "\n".join(f'    <xhtml:link rel="alternate" hreflang="{l}" href="{SITE}/{l}/"/>' for l in LANGS)
    urls = "\n".join(SITEMAP_URL.format(site=SITE, l=l, today=TODAY, alts=alts) for l in LANGS)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            f"{urls}\n</urlset>\n")


if __name__ == "__main__":
    for lang in LANGS:
        n, left = build(lang)
        print(f"{lang}/index.html: {n} texts filled" + (f", NOT filled: {left}" if left else ""))
    (ROOT / "index.html").write_text(ROOT_PAGE)
    (ROOT / "sitemap.xml").write_text(sitemap())
    print("index.html (language redirect) and sitemap.xml written")
