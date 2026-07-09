"""Genera el temario completo extrayendo el texto íntegro del BOE consolidado.

Marco legal: art. 13 TRLPI declara las leyes y disposiciones reglamentarias
dominio público. Reproducir el texto consolidado del BOE es legal.

Salida: data/temario_full.js con los 50 temas compuestos por los artículos
relevantes de cada ley, citados literalmente.

Uso: python pipeline_temario_boe.py
"""

import json
import re
import time
import urllib.request
from html import unescape
from pathlib import Path

ROOT = Path(__file__).parent
CACHE = ROOT / "boe"
CACHE.mkdir(exist_ok=True)
OUT_JS = ROOT.parent / "data" / "temario_full.js"

# Mapeo BOE_id → nombre y URL
LAWS = {
    "CE": ("BOE-A-1978-31229", "Constitución Española de 1978"),
    "LOGP": ("BOE-A-1979-23708", "Ley Orgánica 1/1979, General Penitenciaria"),
    "RP": ("BOE-A-1996-3307", "Reglamento Penitenciario (RD 190/1996)"),
    "CP": ("BOE-A-1995-25444", "Código Penal (LO 10/1995)"),
    "TREBEP": ("BOE-A-2015-11719", "Texto Refundido del EBEP (RDL 5/2015)"),
    "L39_2015": ("BOE-A-2015-10565", "Ley 39/2015, Procedimiento Administrativo Común"),
    "L40_2015": ("BOE-A-2015-10566", "Ley 40/2015, Régimen Jurídico del Sector Público"),
    "LOPDGDD": ("BOE-A-2018-16673", "LO 3/2018, Protección de Datos y Derechos Digitales"),
    "LO_IGUALDAD": ("BOE-A-2007-6115", "LO 3/2007, Igualdad efectiva de mujeres y hombres"),
    "LOPJ": ("BOE-A-1985-12666", "LO 6/1985, del Poder Judicial"),
    "LO_DEFENSOR": ("BOE-A-1981-10325", "LO 3/1981, del Defensor del Pueblo"),
    "LOTC": ("BOE-A-1979-23709", "LO 2/1979, del Tribunal Constitucional"),
    "LORPM": ("BOE-A-2000-641", "LO 5/2000, Responsabilidad Penal del Menor"),
    "LGOB": ("BOE-A-1997-25336", "Ley 50/1997, del Gobierno"),
    "LCSP": ("BOE-A-2017-12902", "Ley 9/2017, Contratos del Sector Público"),
}

# Mapeo tema → bloques. Cada bloque = (LEY_KEY, [articulos]) o (LEY_KEY, "rango")
# Si articulos es None, todo el texto. Si es lista de ints, solo esos.
TEMAS = {
    1:  ("La Constitución Española de 1978", [("CE", "intro"), ("CE", list(range(1, 10))), ("CE", list(range(166, 170)))]),
    2:  ("Derechos y deberes fundamentales", [("CE", list(range(10, 56)))]),
    3:  ("La Corona", [("CE", list(range(56, 66)))]),
    4:  ("Las Cortes Generales", [("CE", list(range(66, 97)))]),
    5:  ("El Gobierno y la Administración", [("CE", list(range(97, 117))), ("LGOB", list(range(1, 10)))]),
    6:  ("El Poder Judicial", [("CE", list(range(117, 128))), ("LOPJ", list(range(1, 30)))]),
    7:  ("El Tribunal Constitucional", [("CE", list(range(159, 166))), ("LOTC", list(range(1, 31)))]),
    8:  ("Defensor del Pueblo y otros órganos", [("CE", [54, 107, 136]), ("LO_DEFENSOR", None)]),
    9:  ("Comunidades Autónomas", [("CE", list(range(137, 159)))]),
    10: ("Administración General del Estado", [("L40_2015", list(range(54, 90)))]),
    11: ("Estatuto Básico del Empleado Público", [("TREBEP", list(range(1, 100)))]),
    12: ("Procedimiento administrativo común", [("L39_2015", list(range(1, 50)))]),
    13: ("Régimen jurídico del sector público", [("L40_2015", list(range(1, 55)))]),
    14: ("Contratos del sector público", [("LCSP", list(range(1, 30)))]),
    15: ("Derecho de la Unión Europea", [("CE", [10, 13, 93, 96])]),
    16: ("Igualdad efectiva entre mujeres y hombres", [("LO_IGUALDAD", list(range(1, 30)) + list(range(51, 65)))]),
    17: ("Protección de datos y transparencia", [("LOPDGDD", list(range(1, 50)) + list(range(79, 100)))]),

    18: ("Fundamentos del Derecho Penal español", [("CP", list(range(1, 17)))]),
    19: ("La ley penal en el tiempo y en el espacio", [("CP", list(range(1, 10)))]),
    20: ("El delito: concepto y estructura", [("CP", list(range(10, 19)))]),
    21: ("Causas que eximen y atenúan la responsabilidad", [("CP", list(range(19, 27))), ("LORPM", list(range(1, 16)))]),
    22: ("Autoría y participación", [("CP", list(range(27, 32)))]),
    23: ("Las penas y su clasificación", [("CP", list(range(32, 80)))]),
    24: ("Suspensión y sustitución de penas", [("CP", list(range(80, 95)))]),
    25: ("Medidas de seguridad", [("CP", list(range(95, 109)))]),
    26: ("Delitos contra la libertad e indemnidad sexual", [("CP", list(range(178, 195)))]),
    27: ("Delitos contra la Administración Pública", [("CP", list(range(404, 446)))]),

    28: ("La LOGP: principios y estructura", [("LOGP", list(range(1, 11)))]),
    29: ("El Reglamento Penitenciario", [("RP", list(range(1, 11)))]),
    30: ("La Administración Penitenciaria", [("LOGP", list(range(78, 85))), ("RP", list(range(269, 277)))]),
    31: ("El ingreso en establecimiento penitenciario", [("LOGP", list(range(15, 24))), ("RP", list(range(15, 30)))]),
    32: ("Tipos de centros penitenciarios", [("LOGP", list(range(7, 14))), ("RP", list(range(11, 16)))]),
    33: ("Separación interior y clasificación", [("LOGP", [16, 72, 73, 74, 75]), ("RP", list(range(99, 110)))]),
    34: ("El régimen ordinario", [("RP", list(range(76, 90)))]),
    35: ("El régimen abierto", [("LOGP", [80, 81, 82, 83]), ("RP", list(range(80, 89)))]),
    36: ("El régimen cerrado", [("LOGP", [10]), ("RP", list(range(89, 96)))]),
    37: ("Tratamiento penitenciario", [("LOGP", list(range(59, 73))), ("RP", list(range(110, 120)))]),
    38: ("Permisos de salida", [("LOGP", [47, 48]), ("RP", list(range(154, 163)))]),
    39: ("Comunicaciones y visitas", [("LOGP", list(range(51, 59))), ("RP", list(range(41, 57)))]),
    40: ("Régimen disciplinario", [("LOGP", list(range(41, 47))), ("RP", list(range(231, 257)))]),
    41: ("Recompensas y beneficios penitenciarios", [("LOGP", [46]), ("RP", list(range(202, 207)) + list(range(256, 264)))]),
    42: ("Libertad condicional", [("CP", [90, 91, 92]), ("RP", list(range(192, 201)))]),
    43: ("Asistencia sanitaria penitenciaria", [("LOGP", list(range(36, 41))), ("RP", list(range(207, 221)))]),
    44: ("Asistencia social y reinserción", [("LOGP", list(range(73, 79))), ("RP", list(range(229, 232)))]),
    45: ("Seguridad y vigilancia interior", [("LOGP", [23, 45]), ("RP", list(range(63, 76)))]),
    46: ("Conducciones y traslados", [("RP", list(range(36, 41)) + list(range(276, 290)))]),
    47: ("El Juez de Vigilancia Penitenciaria", [("LOGP", list(range(76, 81)))]),

    # M4 — Conducta humana: sin texto legal específico, mantenemos resumen
    48: ("Psicología general y de la personalidad", None),
    49: ("Conducta criminal y trastornos asociados", None),
    50: ("Habilidades sociales en el medio penitenciario", None),
}


def fetch_law(boe_id: str) -> str:
    """Descarga (o lee de caché) el texto consolidado HTML."""
    cache = CACHE / f"{boe_id}.html"
    if not cache.exists():
        url = f"https://www.boe.es/buscar/act.php?id={boe_id}"
        print(f"  [http] descargando {boe_id}...")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
        cache.write_bytes(data)
        time.sleep(0.5)  # buen ciudadano
    return cache.read_text(encoding="utf-8", errors="replace")


# Patrones HTML del BOE consolidado
RE_ARTICULO = re.compile(
    r'<h5 class="articulo"[^>]*>([^<]+)</h5>(.*?)(?=<h[2-6][^>]*>|<p class="firma_ind"|$)',
    re.S,
)
RE_PARRAFO = re.compile(r'<p class="(?:parrafo|parrafo_2)[^"]*"[^>]*>(.*?)</p>', re.S)
RE_TAGS = re.compile(r"<[^>]+>")
RE_WHITESPACE = re.compile(r"\s+")

# Mapeo de palabras españolas a números enteros para parsear cabeceras tipo
# "Artículo primero", "Artículo treinta y cinco" (LOGP, ley antigua).
ORDINAL_WORDS = {
    "primero": 1, "segundo": 2, "tercero": 3, "cuarto": 4, "quinto": 5,
    "sexto": 6, "séptimo": 7, "septimo": 7, "octavo": 8, "noveno": 9, "décimo": 10, "decimo": 10,
}
UNITS = {
    "uno": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5,
    "seis": 6, "siete": 7, "ocho": 8, "nueve": 9,
}
SPECIAL_10S = {
    "diez": 10, "once": 11, "doce": 12, "trece": 13, "catorce": 14, "quince": 15,
    "dieciséis": 16, "dieciseis": 16, "diecisiete": 17, "dieciocho": 18, "diecinueve": 19,
    "veinte": 20, "veintiuno": 21, "veintidós": 22, "veintidos": 22, "veintitrés": 23, "veintitres": 23,
    "veinticuatro": 24, "veinticinco": 25, "veintiséis": 26, "veintiseis": 26,
    "veintisiete": 27, "veintiocho": 28, "veintinueve": 29,
}
TENS = {
    "treinta": 30, "cuarenta": 40, "cincuenta": 50, "sesenta": 60,
    "setenta": 70, "ochenta": 80, "noventa": 90, "ciento": 100, "cien": 100,
}


def parse_spanish_number(s: str) -> int | None:
    """Convierte 'primero', 'cuarenta y dos', 'sesenta y seis' en entero."""
    s = s.lower().strip()
    if s.isdigit():
        return int(s)
    if s in ORDINAL_WORDS:
        return ORDINAL_WORDS[s]
    if s in SPECIAL_10S:
        return SPECIAL_10S[s]
    if s in TENS:
        return TENS[s]
    if s in UNITS:
        return UNITS[s]
    # Forma compuesta: "treinta y cinco", "ciento veinte"
    parts = re.split(r"\s+y\s+|\s+", s)
    if len(parts) == 3 and parts[1] == "y":
        a = TENS.get(parts[0])
        b = UNITS.get(parts[2])
        if a and b:
            return a + b
    if len(parts) == 2:
        if parts[0] in TENS:
            b = UNITS.get(parts[1]) or SPECIAL_10S.get(parts[1])
            if b:
                return TENS[parts[0]] + b
        if parts[0] == "ciento":
            b = UNITS.get(parts[1]) or SPECIAL_10S.get(parts[1]) or TENS.get(parts[1])
            if b:
                return 100 + b
    return None


def clean_html(s: str) -> str:
    s = RE_TAGS.sub(" ", s)
    s = unescape(s)
    s = RE_WHITESPACE.sub(" ", s)
    return s.strip()


def parse_articles(html: str) -> dict[int, dict]:
    """Devuelve {numero: {'header': 'Artículo X', 'text': '...'}}"""
    arts = {}
    for m in RE_ARTICULO.finditer(html):
        header = m.group(1).strip()
        body = m.group(2)
        # Intento 1: número arábigo "Artículo 42" o "Artículo 15 bis"
        num = None
        bis_suffix = ""
        m_num = re.match(r"Artículo\s+(\d+)(\s*bis)?", header)
        if m_num:
            num = int(m_num.group(1))
            if m_num.group(2):
                bis_suffix = "_bis"
        else:
            # Intento 2: número en palabras "Artículo cuarenta y cinco"
            m_word = re.match(r"Artículo\s+(.+?)(?:\.|$|\s*bis)", header.split(".")[0])
            if m_word:
                word_str = m_word.group(1).strip()
                # Limpiar "bis" si está al final
                word_str = re.sub(r"\s+bis\s*$", "", word_str, flags=re.I)
                num = parse_spanish_number(word_str)
                if num and "bis" in header.lower():
                    bis_suffix = "_bis"
        if num is None:
            continue
        # Las variantes "bis" se almacenan con clave string, pero las normales
        # con clave int para que los rangos numéricos funcionen.
        key = f"{num}{bis_suffix}" if bis_suffix else num
        # Extraer parrafos
        paragraphs = []
        for pm in RE_PARRAFO.finditer(body):
            text = clean_html(pm.group(1))
            if text:
                paragraphs.append(text)
        if paragraphs:
            arts[key] = {"header": header, "text": "\n\n".join(paragraphs)}
    return arts


def build_tema(bloques) -> str:
    """Compone el contenido del tema concatenando los bloques solicitados."""
    if bloques is None:
        return None  # tema sin texto legal asociado
    parts = []
    for ley_key, articulos in bloques:
        boe_id, ley_nombre = LAWS[ley_key]
        html = fetch_law(boe_id)
        arts = parse_articles(html)
        if not arts:
            print(f"  [WARN] {ley_key}: 0 artículos parseados")
            continue
        parts.append(f"=== {ley_nombre} ===")
        if articulos == "intro":
            # Solo cabecera, sin articulado
            continue
        if articulos is None:
            articulos = sorted(arts.keys())
        for n in articulos:
            if n in arts:
                parts.append(f"\n{arts[n]['header']}\n\n{arts[n]['text']}")
    return "\n\n".join(parts)


def main():
    print(f"Descargando {len(LAWS)} leyes consolidadas del BOE...")
    for key, (boe_id, name) in LAWS.items():
        fetch_law(boe_id)
    print()

    print(f"Generando contenido de {len(TEMAS)} temas...")
    contents = {}
    stats = {}
    for num, (nombre, bloques) in TEMAS.items():
        if bloques is None:
            contents[num] = None
            stats[num] = (nombre, 0, "sin texto legal")
            continue
        text = build_tema(bloques)
        contents[num] = text
        if text:
            stats[num] = (nombre, len(text), f"{len(text):,} chars")
        else:
            stats[num] = (nombre, 0, "vacio")

    # Generar JS - usar Object.assign para no pisar los temas sin texto legal
    # que ya tiene definidos data/temario_content.js (M4: Conducta humana).
    print(f"\nEscribiendo {OUT_JS}...")
    js_lines = [
        "// Temario completo IIPP - texto íntegro del BOE consolidado",
        "// Fuente: dominio público según art. 13 TRLPI",
        "// Generado por pipeline_temario_boe.py",
        "// Hace merge sobre TEMARIO_CONTENT existente (M4 mantiene resúmenes pedagógicos).",
        "",
        "window.IIAPP = window.IIAPP || {};",
        "window.IIAPP.TEMARIO_CONTENT = window.IIAPP.TEMARIO_CONTENT || {};",
        "Object.assign(window.IIAPP.TEMARIO_CONTENT, {",
    ]
    for num in sorted(contents):
        text = contents[num]
        if text:
            js_lines.append(f"  {num}: {json.dumps(text, ensure_ascii=False)},")
    js_lines.append("});")
    OUT_JS.write_text("\n".join(js_lines), encoding="utf-8")

    # Resumen
    print(f"\n=== Resumen ===")
    total_chars = sum(s[1] for s in stats.values())
    print(f"Total: {len(contents)} temas, {total_chars:,} caracteres")
    print(f"Salida: {OUT_JS} ({OUT_JS.stat().st_size:,} bytes)")
    for num in sorted(stats):
        nombre, n, label = stats[num]
        print(f"  {num:>3}. {nombre[:50]:<50} {label}")


if __name__ == "__main__":
    main()
