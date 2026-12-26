"""Descarga las normas del temario desde la API de datos abiertos del BOE y
genera data/leyes/<sigla>.json (un fichero por norma, un registro por artículo).

Sustituye a pipeline_temario_oficial.py: mismo contenido legal, pero sin
duplicar artículos entre temas y con la fecha de la última redacción de cada
uno. Esa fecha permite avisar cuando una pregunta de examen es anterior a la
reforma del artículo que la responde.

Uso:  python oficial/leyes.py            (todas)
      python oficial/leyes.py RP LOGP    (solo esas)
"""
import datetime
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "data" / "leyes"
API = "https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/"

NORMAS = {
    "CE": ("BOE-A-1978-31229", "Constitución Española"),
    "LOGP": ("BOE-A-1979-23708", "Ley Orgánica General Penitenciaria"),
    "RP": ("BOE-A-1996-3307", "Reglamento Penitenciario (RD 190/1996)"),
    "RP81": ("BOE-A-1981-14095", "Reglamento Penitenciario de 1981 (RD 1201/1981)"),
    "CP": ("BOE-A-1995-25444", "Código Penal"),
    "LECRIM": ("BOE-A-1882-6036", "Ley de Enjuiciamiento Criminal"),
    "TREBEP": ("BOE-A-2015-11719", "Estatuto Básico del Empleado Público"),
    "LPAC": ("BOE-A-2015-10565", "Ley 39/2015, Procedimiento Administrativo Común"),
    "LRJSP": ("BOE-A-2015-10566", "Ley 40/2015, Régimen Jurídico del Sector Público"),
    "LCSP": ("BOE-A-2017-12902", "Ley 9/2017, Contratos del Sector Público"),
    "LGP": ("BOE-A-2003-21614", "Ley 47/2003, General Presupuestaria"),
    "LOEP": ("BOE-A-2012-5730", "LO 2/2012, Estabilidad Presupuestaria"),
    "LOPJ": ("BOE-A-1985-12666", "LO 6/1985, del Poder Judicial"),
    "LOTC": ("BOE-A-1979-23709", "LO 2/1979, del Tribunal Constitucional"),
    "LODP": ("BOE-A-1981-10325", "LO 3/1981, del Defensor del Pueblo"),
    "EOMF": ("BOE-A-1982-837", "Ley 50/1981, Estatuto del Ministerio Fiscal"),
    "LGOB": ("BOE-A-1997-25336", "Ley 50/1997, del Gobierno"),
    "RDMIR": ("BOE-A-2024-3793", "RD 207/2024, estructura del Ministerio del Interior"),
    "RDTPFE": ("BOE-A-2015-2115", "RD 122/2015, Trabajo Penitenciario y Formación para el Empleo"),
    "RDLAB": ("BOE-A-2001-13171", "RD 782/2001, relación laboral de los penados"),
    "RDTBC": ("BOE-A-2011-10598", "RD 840/2011, trabajos en beneficio de la comunidad"),
    "L23": ("BOE-A-2014-12029", "Ley 23/2014, reconocimiento mutuo en la UE"),
    "LOHC": ("BOE-A-1984-11620", "LO 6/1984, Habeas Corpus"),
    "LVOL": ("BOE-A-2015-11072", "Ley 45/2015, de Voluntariado"),
    "LTBG": ("BOE-A-2013-12887", "Ley 19/2013, de Transparencia"),
    "LOI": ("BOE-A-2007-6115", "LO 3/2007, Igualdad efectiva"),
    "LOVG": ("BOE-A-2004-21760", "LO 1/2004, Violencia de Género"),
    "LDEP": ("BOE-A-2006-21990", "Ley 39/2006, de Dependencia"),
    "LGD": ("BOE-A-2013-12632", "RDLeg 1/2013, derechos de las personas con discapacidad"),
    "RDE": ("BOE-A-2021-5032", "RD 203/2021, sector público por medios electrónicos"),
    "LINC": ("BOE-A-1985-151", "Ley 53/1984, de Incompatibilidades"),
    "RDDIS": ("BOE-A-1986-1216", "RD 33/1986, régimen disciplinario de funcionarios"),
    "RGI": ("BOE-A-1995-8729", "RD 364/1995, Reglamento General de Ingreso"),
    "RSA": ("BOE-A-1995-8730", "RD 365/1995, situaciones administrativas"),
    "L30": ("BOE-A-1984-17387", "Ley 30/1984, reforma de la Función Pública"),
    "OINT": ("BOE-A-2005-6098", "Orden INT/985/2005, delegación de atribuciones"),
    "L36": ("BOE-A-1977-12678", "Ley 36/1977, Cuerpos Penitenciarios"),
    "L39": ("BOE-A-1970-1455", "Ley 39/1970, Cuerpos Penitenciarios"),
    "LOEX": ("BOE-A-2000-544", "LO 4/2000, de Extranjería"),
    "CC": ("BOE-A-1889-4763", "Código Civil"),
    "RCD": ("BOE-A-1982-5196", "Reglamento del Congreso"),
    "RS": ("BOE-A-1994-10830", "Reglamento del Senado"),
}

UNIDADES = {p: i for i, p in enumerate(
    "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince "
    "dieciseis diecisiete dieciocho diecinueve veinte veintiuno veintidos veintitres veinticuatro "
    "veinticinco veintiseis veintisiete veintiocho veintinueve".split())}
UNIDADES.update({"treinta": 30, "cuarenta": 40, "cincuenta": 50, "sesenta": 60, "setenta": 70,
                 "ochenta": 80, "noventa": 90, "cien": 100, "ciento": 100,
                 "doscientos": 200, "trescientos": 300, "cuatrocientos": 400, "quinientos": 500, "seiscientos": 600})
UNIDADES.update({p: i for i, p in enumerate(
    "primero segundo tercero cuarto quinto sexto septimo octavo noveno decimo".split(), 1)})
SIN_TILDE = str.maketrans("áéíóú", "aeiou")
SUFIJOS = "bis|ter|quater|quinquies|sexies|septies|octies|nonies|decies|undecies|duodecies"


def numero(titulo):
    """'Artículo treinta y siete bis' -> '37 bis'. None si no es un artículo numerado."""
    t = titulo.lower().translate(SIN_TILDE)
    m = re.match(r"art(?:iculo|\.)?\s+(.+)", t)
    if not m:
        return None
    resto = m[1]
    d = re.match(rf"(\d+)(?:\.?\s*[ºo°])?\.?(?:\s+({SUFIJOS})\b)?", resto)
    if d:
        return d[1] + (f" {d[2]}" if d[2] else "")
    total, visto, suf = 0, False, ""
    for p in re.findall(r"[a-z]+", resto):
        if p == "y" and visto:
            continue
        if p in UNIDADES:
            total += UNIDADES[p]
            visto = True
        else:
            if re.fullmatch(SUFIJOS, p):
                suf = " " + p
            break
    return f"{total}{suf}" if visto else None


def texto(p):
    return re.sub(r"\s+", " ", html.unescape("".join(p.itertext()))).strip()


def descargar(boe_id, parte):
    req = urllib.request.Request(API + boe_id + parte, headers={"Accept": "application/xml"})
    return ET.fromstring(urllib.request.urlopen(req, timeout=50).read())


def vigente_rp81(n):
    """RD 190/1996, derogatoria única.3 y transitoria tercera: lo demás está derogado,
    aunque el texto consolidado del BOE lo siga mostrando."""
    return 108 <= n <= 111 or n == 124 or 277 <= n <= 324 or 328 <= n <= 332 or 334 <= n <= 343


def procesar(sigla):
    boe_id, corto = NORMAS[sigla]
    raiz, meta = descargar(boe_id, "/texto"), descargar(boe_id, "/metadatos")
    hoy = datetime.date.today().strftime("%Y%m%d")
    arts, epigrafe = {}, ""
    for b in raiz.iter("bloque"):
        versiones = [v for v in b.findall("version") if (v.get("fecha_vigencia") or "0") <= hoy]
        if not versiones:
            continue
        v = max(versiones, key=lambda x: (x.get("fecha_vigencia") or "0", x.get("fecha_publicacion") or "0"))
        # Los descendientes incluyen las notas de redacción del BOE (blockquote): fuera.
        parrafos = [p for p in v if p.tag == "p" and not re.search(r"nota|cita|pie", p.get("class") or "")]
        lineas = [t for t in map(texto, parrafos) if t]
        for tabla in v.iter("table"):
            lineas += [" · ".join(filter(None, map(texto, tr))) for tr in tabla.iter("tr")]
        if b.get("tipo") != "precepto":
            if b.get("tipo") == "encabezado" and lineas:
                epigrafe = ". ".join(lineas)
            continue
        if not lineas:
            continue
        n = numero(lineas[0]) or numero(b.get("titulo") or "")
        if n is None and sigla == "OINT" and not lineas[0].lower().startswith("disposici"):
            n = (b.get("titulo") or "").lower() or None
        if n is None or (sigla == "CC" and int(n.split()[0]) > 41):
            continue
        if sigla == "RP81" and not vigente_rp81(int(n.split()[0])):
            continue
        reg = {"n": n, "t": lineas[0].rstrip("."), "x": "\n".join(lineas[1:]) or "(Sin contenido)",
               "f": v.get("fecha_vigencia") or v.get("fecha_publicacion"), "h": epigrafe}
        if n not in arts or len(reg["x"]) > len(arts[n]["x"]):
            arts[n] = reg
    salida = {
        "sigla": sigla, "id": boe_id, "corto": corto,
        "titulo": meta.findtext(".//titulo"),
        "actualizado": (meta.findtext(".//fecha_actualizacion") or "")[:8],
        "arts": list(arts.values()),
    }
    (SALIDA / f"{sigla}.json").write_text(json.dumps(salida, ensure_ascii=False, separators=(",", ":")), encoding="utf8")
    return sigla, len(arts), salida["actualizado"]


if __name__ == "__main__":
    SALIDA.mkdir(parents=True, exist_ok=True)
    pedidas = sys.argv[1:] or list(NORMAS)
    with ThreadPoolExecutor(6) as ex:
        for s, n, f in ex.map(procesar, pedidas):
            print(f"{s:8} {n:5} artículos · consolidado {f}")
