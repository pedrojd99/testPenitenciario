"""Genera los iconos de la app y la imagen para compartir. Uso: python scripts/imagenes.py
Necesita playwright con Chromium y el servidor local (npm run local) para las fuentes."""
import os
from playwright.sync_api import sync_playwright
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
BURBUJAS = '<g fill="none" stroke="#e58a72" stroke-width="{g}"><ellipse cx="38" cy="36" rx="9" ry="12"/><ellipse cx="62" cy="36" rx="9" ry="12"/><ellipse cx="38" cy="66" rx="9" ry="12"/></g><ellipse cx="62" cy="66" rx="11" ry="14" fill="#1d3fc4"/>'
fila = lambda n, l: f'<tr><td>{n}</td>' + "".join(f'<td><i class="{"x" if c == l else ""}">{c}</i></td>' for c in "ABCD") + "</tr>"
OG = f"""<style>@font-face{{font-family:A;src:url(http://localhost:4173/fuentes/archivo.woff2);font-weight:400 800;font-stretch:75% 125%}}
body{{margin:0;width:1200px;height:630px;background:#f4f6f8;font-family:A;color:#18212c;display:flex;align-items:center;justify-content:space-between;padding:0 72px;box-sizing:border-box}}
h1{{font:750 84px/.98 A;font-stretch:82%;letter-spacing:-.02em;margin:0 0 28px;width:640px}}p{{font:500 30px/1.35 A;color:#566270;margin:0;width:600px}}b{{color:#18212c}}
table{{background:#fff;border:2px solid #f0b3a3;border-radius:8px;padding:22px 26px;border-spacing:9px 9px}}td{{font:600 24px A;color:#566270}}i{{display:grid;place-items:center;width:40px;height:50px;border:2.5px solid #f0b3a3;border-radius:50%;color:#a8432a;font:600 20px A}}i.x{{background:#1d3fc4;border-color:#1d3fc4;color:#fff}}</style>
<div><h1>Oposita con el examen de verdad</h1><p><b>IIAPP.</b> Ayudantes de Instituciones Penitenciarias, con las convocatorias de 2024, 2025 y 2026 completas.</p></div>
<table>{fila(27,"D")}{fila(28,"B")}{fila(29,"B")}{fila(30,"C")}{fila(31,"")}{fila(32,"A")}{fila(33,"C")}</table>"""
with sync_playwright() as pw:
    n = pw.chromium.launch()
    for t in (192, 512):
        p = n.new_page(viewport={"width": t, "height": t})
        p.set_content(f'<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="{t}" height="{t}" style="display:block"><rect width="100" height="100" fill="#fff"/>{BURBUJAS.format(g=4)}</svg>')
        p.screenshot(path=f"{RAIZ}/icons/icon-{t}.png")
    p = n.new_page(viewport={"width": 1200, "height": 630})
    p.goto("http://localhost:4173/manifest.json")
    p.set_content(OG)
    p.evaluate("document.fonts.ready")
    p.wait_for_timeout(300)
    p.screenshot(path=f"{RAIZ}/landing/og-image.png")
    n.close()
