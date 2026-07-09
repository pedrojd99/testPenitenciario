"""Genera el TEMARIO OFICIAL desarrollado a partir de:
1. La estructura oficial publicada en el BOE (BOE-A-2024-20599 Anexo II).
2. El articulado completo de las leyes citadas (BOE consolidado).

Para cada uno de los 50 temas oficiales se compone:
- El epígrafe oficial (literal del BOE de la convocatoria)
- Subepígrafes oficiales (literal)
- Articulado completo de las leyes y artículos referenciados

Marco legal: art. 13 TRLPI - leyes y disposiciones reglamentarias son dominio público.

Salida: data/temario_full.js (sustituye al anterior)
Uso:    python pipeline_temario_oficial.py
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

LAWS = {
    "CE":          ("BOE-A-1978-31229", "Constitución Española de 1978"),
    "LOGP":        ("BOE-A-1979-23708", "Ley Orgánica 1/1979, General Penitenciaria"),
    "RP":          ("BOE-A-1996-3307",  "Reglamento Penitenciario (RD 190/1996)"),
    "CP":          ("BOE-A-1995-25444", "Código Penal (LO 10/1995)"),
    "TREBEP":      ("BOE-A-2015-11719", "Texto Refundido del EBEP (RDL 5/2015)"),
    "L39_2015":    ("BOE-A-2015-10565", "Ley 39/2015 PAC"),
    "L40_2015":    ("BOE-A-2015-10566", "Ley 40/2015 RJSP"),
    "LOPDGDD":     ("BOE-A-2018-16673", "LO 3/2018 LOPDGDD"),
    "LO_IGUALDAD": ("BOE-A-2007-6115",  "LO 3/2007 Igualdad"),
    "LOPJ":        ("BOE-A-1985-12666", "LO 6/1985 del Poder Judicial"),
    "LO_DEFENSOR": ("BOE-A-1981-10325", "LO 3/1981 Defensor del Pueblo"),
    "LOTC":        ("BOE-A-1979-23709", "LO 2/1979 del Tribunal Constitucional"),
    "LORPM":       ("BOE-A-2000-641",   "LO 5/2000 Responsabilidad Penal del Menor"),
    "LGOB":        ("BOE-A-1997-25336", "Ley 50/1997 del Gobierno"),
    "LCSP":        ("BOE-A-2017-12902", "Ley 9/2017 Contratos del Sector Público"),
    "L_VOLUNTARIADO": ("BOE-A-2015-11072", "Ley 45/2015 de Voluntariado"),
    "L_TRANSPARENCIA": ("BOE-A-2013-12887", "Ley 19/2013 de Transparencia"),
    "L_DEPENDENCIA": ("BOE-A-2006-21990", "Ley 39/2006 de Dependencia"),
    "L_VG":        ("BOE-A-2004-21760", "LO 1/2004 Violencia de Género"),
    "L_DISCAPACIDAD": ("BOE-A-2013-12632", "RDL 1/2013 Derechos Personas con Discapacidad"),
    "L_ESTABILIDAD": ("BOE-A-2012-5730", "LO 2/2012 Estabilidad Presupuestaria"),
    "LECRIM":      ("BOE-A-1882-6036",  "Ley Enjuiciamiento Criminal"),
    "L23_2014":    ("BOE-A-2014-12029", "Ley 23/2014 Reconocimiento Mutuo"),
}

# Temario OFICIAL (BOE-A-2024-20599, Anexo II)
# Para cada tema: (titulo_oficial_literal, [(LEY, [articulos] o "all")])
TEMAS = {
    # === PRIMERA PARTE ===
    1: ("La Constitución Española de 1978: principios generales, estructura y contenido. Derechos y deberes fundamentales. La Corona. Funciones constitucionales del Rey. Las Cortes Generales. La elaboración de las leyes. El Defensor del Pueblo. Nombramiento y «status». Competencias.",
        [("CE", list(range(1, 97))), ("LO_DEFENSOR", "all")]),
    2: ("El Poder Judicial. La organización judicial. Actuaciones judiciales. El Consejo General del Poder Judicial. El Tribunal Constitucional: Composición y atribuciones. El Ministerio Fiscal.",
        [("CE", list(range(117, 128)) + list(range(159, 166))), ("LOPJ", list(range(1, 50))), ("LOTC", "all")]),
    3: ("El Gobierno: El Consejo de Ministros, el Presidente del Gobierno, los Ministros, otros miembros. La Administración Periférica del Estado: Los Delegados de Gobierno, Subdelegados del Gobierno y Directores Insulares.",
        [("CE", list(range(97, 117))), ("LGOB", "all"), ("L40_2015", list(range(54, 90)))]),
    4: ("La Organización Territorial del Estado. Instituciones Fundamentales de las Comunidades Autónomas. Comunidades Autónomas. Competencias en materia penitenciaria.",
        [("CE", list(range(137, 159)))]),
    5: ("La Unión Europea: Tratados originarios y modificativos. Las Instituciones Comunitarias: Parlamento, Consejo, Consejo Europeo, Comisión, TJUE, Tribunal de Cuentas, BCE.",
        [("CE", [13, 93, 96])]),
    6: ("Estructura orgánica del Ministerio de Interior. La Secretaría General de Instituciones Penitenciarias. Entidad Pública Estatal de Trabajo Penitenciario y Formación para el Empleo.",
        [("RP", list(range(269, 285)))]),
    7: ("El personal de Instituciones Penitenciarias: Los diferentes cuerpos de funcionarios. El Cuerpo de Ayudantes de Instituciones Penitenciarias: Funciones generales y funciones a desempeñar en las distintas unidades de servicio.",
        [("RP", list(range(276, 290))), ("TREBEP", [9, 10, 11])]),
    8: ("Régimen jurídico del personal al servicio de las Administraciones Públicas. TREBEP. Derechos y deberes. Régimen de incompatibilidades. La responsabilidad disciplinaria.",
        [("TREBEP", "all")]),
    9: ("El acceso al empleo público: Principios rectores y requisitos. Sistemas selectivos. La adquisición y pérdida de la condición de funcionario público. La provisión de los puestos de trabajo. Las situaciones administrativas.",
        [("TREBEP", list(range(55, 100)))]),
    10: ("Los contratos del Sector Público: conceptos y clases. Procedimiento de adjudicación. Su cumplimiento. La revisión de precios y otras alteraciones contractuales. Incumplimiento.",
        [("LCSP", list(range(1, 60)))]),
    11: ("Ley 45/2015, de 14 de octubre, de Voluntariado. Objeto. Ámbito. Concepto. Derechos y deberes. Relaciones. Medidas de fomento.",
        [("L_VOLUNTARIADO", "all")]),
    12: ("Políticas Públicas. Igualdad de género y no discriminación. Violencia de género. Integración personas con discapacidad. Régimen jurídico de la Dependencia. Administración Electrónica.",
        [("LO_IGUALDAD", list(range(1, 30))), ("L_VG", list(range(1, 30))), ("L_DEPENDENCIA", list(range(1, 30)))]),
    13: ("El Gobierno abierto. Transparencia y acceso a la información pública. Participación. Rendición de cuentas. Buen gobierno.",
        [("L_TRANSPARENCIA", "all")]),
    14: ("La actividad de las Administraciones Públicas. Derechos y obligaciones. Registro y archivos. Obligación de resolver. Silencio administrativo.",
        [("L39_2015", list(range(1, 35)))]),
    15: ("Las fuentes del Derecho Administrativo. Principio de legalidad. Jerarquía. El acto administrativo. Eficacia y validez. Recursos administrativos.",
        [("L39_2015", list(range(34, 130)))]),
    16: ("El Régimen Jurídico de las AAPP. PAC: garantías y fases. El procedimiento administrativo sancionador.",
        [("L40_2015", list(range(1, 55))), ("L39_2015", list(range(53, 100)))]),
    17: ("El Presupuesto: concepto. Principios presupuestarios. Presupuesto del Estado en España. Estabilidad presupuestaria.",
        [("L_ESTABILIDAD", "all")]),

    # === SEGUNDA PARTE I — DERECHO PENAL ===
    18: ("El Derecho Penal. Concepto, contenido y fuentes. Poder punitivo del Estado. Garantías penales y de aplicación de la Ley Penal. CP: Estructura y contenido.",
        [("CP", list(range(1, 17)))]),
    19: ("Delitos: Concepto y clases. Grados de ejecución. Formas de resolución manifestada. Circunstancias modificativas de la responsabilidad criminal.",
        [("CP", list(range(10, 80)))]),
    20: ("Personas criminalmente responsables. Las penas: Concepto, fines, clases y efectos. Penas privativas de libertad. Prisión permanente revisable.",
        [("CP", list(range(27, 80)))]),
    21: ("Suspensión de la ejecución de las penas privativas de libertad. Penas privativas de derechos. Trabajos en beneficio de la comunidad. Medidas de seguridad. Extinción de la responsabilidad criminal.",
        [("CP", list(range(80, 135)))]),
    22: ("Principales delitos (1): Homicidio. Lesiones. Violencia de género/doméstica. Patrimonio: hurto, robos. Libertad: detención ilegal, secuestros. Amenazas. Coacciones. Salud pública: tráfico de drogas.",
        [("CP", list(range(138, 173)) + list(range(234, 274)) + list(range(359, 388)))]),
    23: ("Principales delitos (2): Torturas. Integridad moral. Libertad sexual. Honor. Falsedades. Usurpación funciones públicas. Intrusismo.",
        [("CP", list(range(173, 220)) + list(range(390, 405)))]),
    24: ("Delitos contra la Administración Pública. Prevaricación. Abandono de destino. Cohecho. Tráfico de influencias. Malversación.",
        [("CP", list(range(404, 446)))]),
    25: ("Delitos contra la Administración de Justicia. Quebrantamiento de condena. Delitos contra Instituciones del Estado. Delitos por funcionarios contra garantías constitucionales en penitenciaria.",
        [("CP", list(range(446, 545)))]),
    26: ("La jurisdicción penal. El proceso penal: concepto, objeto y tipos. Las partes. Actos procesales. Medidas cautelares.",
        # LECrim: competencia y jurisdiccion (1-51), partes (100-109, 118-125,
        # acciones penal/civil), medidas cautelares (detencion 489-501, prision
        # provisional 502-519, fianzas y embargo 589-614).
        [("LECRIM", list(range(1, 52)) + list(range(100, 110)) + list(range(118, 126))
                    + list(range(299, 302)) + list(range(489, 520)) + list(range(589, 615)))]),
    27: ("Procedimiento ordinario y abreviado. Habeas Corpus. Recursos: reforma, apelación, súplica, queja, casación, revisión y amparo.",
        # LECrim: sumario/procedimiento ordinario (299-324), recursos contra
        # resoluciones (216-238), procedimiento abreviado (757-803), casacion
        # (847-906) y revision (954-961). El Habeas Corpus se regula en la LO
        # 6/1984 (no cacheada en oficial/boe/); se cubre el amparo procesal de
        # la detencion via LECrim 489-501 y 520.
        [("LECRIM", list(range(216, 239)) + list(range(299, 325)) + [520, 521, 522]
                    + list(range(757, 804)) + list(range(847, 907)) + list(range(954, 962)))]),

    # === SEGUNDA PARTE II — DERECHO PENITENCIARIO ===
    28: ("Regulación supranacional: Convenios, Tratados, Pactos, Declaraciones, Recomendaciones. Traslados de personas condenadas. ONU y Consejo de Europa. Ley 23/2014 reconocimiento mutuo.",
        [("L23_2014", list(range(1, 30)))]),
    29: ("El Derecho Penitenciario: Concepto, contenido y fuentes. Evolución histórica. Normativa vigente. Líneas generales del artículo 25.2 CE.",
        [("CE", [25]), ("LOGP", list(range(1, 5)))]),
    30: ("La relación jurídico-penitenciaria. Derechos de los internos: clases, límites, sistema de protección y régimen de garantías. Deberes de los internos.",
        [("LOGP", list(range(1, 11)) + [50]), ("RP", list(range(2, 11)))]),
    31: ("Prestaciones de la Administración Penitenciaria. Asistencia sanitaria. Higiene y alimentación. Asistencia religiosa. Acción Social Penitenciaria.",
        [("LOGP", list(range(20, 35))), ("RP", list(range(207, 232)))]),
    32: ("Régimen Penitenciario (1): Concepto y principios. Organización Centro. Ingreso. Relaciones con el exterior: comunicaciones, visitas, paquetes. Participación. Información, quejas, recursos. Conducciones y traslados.",
        [("LOGP", list(range(15, 25)) + list(range(50, 60))), ("RP", list(range(15, 60)))]),
    33: ("Régimen Penitenciario (2). Seguridad: exterior e interior. Principios, medidas preventivas y de control. Medios coercitivos.",
        [("LOGP", [23, 45]), ("RP", list(range(63, 80)))]),
    34: ("Clasificación de tipos de establecimientos. El régimen ordinario. El régimen de preventivos.",
        [("LOGP", list(range(7, 14))), ("RP", list(range(11, 16)) + list(range(76, 90)))]),
    35: ("El régimen cerrado: criterios y modalidades. El régimen abierto: objetivos, criterios y centros.",
        [("LOGP", [10, 80, 81, 82, 83]), ("RP", list(range(80, 100)))]),
    36: ("Tratamiento (1): Concepto, fines y principios. Separación interior. Clasificación en grados. Individualización científica. Central Penitenciaria de Observación.",
        [("LOGP", list(range(59, 76))), ("RP", list(range(99, 115)))]),
    37: ("Tratamiento (2): Elementos y programas. Formación, cultura y deporte. Colaboración régimen-tratamiento.",
        [("LOGP", list(range(59, 80))), ("RP", list(range(110, 140)))]),
    38: ("La relación laboral en el medio penitenciario. Tipos de trabajo. Extinción y suspensión. Entidad Pública Estatal de Trabajo Penitenciario. Nóminas y SS de los internos trabajadores.",
        [("LOGP", list(range(26, 36))), ("RP", list(range(132, 155)))]),
    39: ("Los permisos de salida: Concepto y naturaleza. Clases, duración y requisitos. Procedimiento de concesión.",
        [("LOGP", [47, 48]), ("RP", list(range(154, 163)))]),
    40: ("Libertad y excarcelación. Procedimiento de expulsión de extranjeros. Suspensión de la ejecución y libertad condicional. Beneficios penitenciarios.",
        [("CP", [89, 90, 91, 92]), ("LOGP", list(range(76, 80))), ("RP", list(range(192, 207)))]),
    41: ("Formas especiales de ejecución de la pena de prisión. Prisión permanente revisable. Trabajos en beneficio de la comunidad. Localización permanente. SGPMA.",
        [("CP", list(range(35, 56)) + [78])]),
    42: ("El régimen disciplinario: Principios. Faltas y sanciones. Procedimiento sancionador. Ejecutoriedad. Prescripción y cancelación. Recompensas.",
        [("LOGP", list(range(41, 47))), ("RP", list(range(231, 264)))]),
    43: ("El control de la actividad penitenciaria por el JVP: Normativa. Atribución de competencias. Cuestiones procesales. Recursos contra sus resoluciones.",
        [("LOGP", list(range(76, 81)))]),
    44: ("Modelo organizativo penitenciario. Órganos colegiados: composición y funciones. Órganos unipersonales: Director, Subdirectores, Administrador, Jefes de Servicios.",
        [("RP", list(range(269, 290)))]),
    45: ("Régimen administrativo (1). Oficina de gestión penitenciaria. Expediente personal del interno. Sentencia y liquidación de condena. Documentación de tratamiento.",
        [("RP", list(range(15, 30)) + list(range(102, 130)))]),
    46: ("Régimen administrativo (2). Oficina de servicio interior. Partes disciplinarios y de recuento. Servicios: acceso, rastrillo, comunicaciones, ingresos, salidas, paquetes. Identificación: dactilogramas.",
        [("RP", list(range(63, 80)) + list(range(40, 50)))]),
    47: ("Régimen económico de los Establecimientos. Patrimonio. Contabilidad. Cuentas. Almacenes. Economatos, cocinas, alimentación, vestuario. Peculio. Pertenencias. Habilitación. Inventario.",
        [("RP", list(range(290, 320)))]),

    # === SEGUNDA PARTE III — CONDUCTA HUMANA ===
    48: ("Elementos de la conducta humana. Estímulos y respuestas. Refuerzo y castigo. Técnicas de evaluación: observación, autoobservación, autorregistro, autoinformes, registros psicofisiológicos. Integración de los datos y realización de informes.",
        []),  # sin texto legal
    49: ("Organización social de la prisión. Control formal e informal. Código del recluso, jerga y lenguaje. Subculturas carcelarias. Hacinamiento y conducta. Efectos psicológicos de la reclusión. Prisionización y socialización.",
        []),
    50: ("Comportamiento social. Asertividad. Habilidades sociales. Evaluación, medida y déficits. Programas de entrenamiento. Conducta adictiva en prisión.",
        []),
}


# -------- HTTP + parser HTML BOE --------

def fetch_law(boe_id: str) -> str:
    cache = CACHE / f"{boe_id}.html"
    if not cache.exists():
        url = f"https://www.boe.es/buscar/act.php?id={boe_id}"
        print(f"  [http] {boe_id}...")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = r.read()
            cache.write_bytes(data)
            time.sleep(0.5)
        except Exception as e:
            print(f"     ERROR: {e}")
            return ""
    return cache.read_text(encoding="utf-8", errors="replace")


RE_ARTICULO = re.compile(
    r'<h5 class="articulo"[^>]*>([^<]+)</h5>(.*?)(?=<h[2-6][^>]*>|<p class="firma_ind"|$)',
    re.S,
)
# El BOE marca el cuerpo de los articulos con clases parrafo* y sangrado*.
# Excluimos notas al pie, enlaces "subir" y separadores de bloque.
RE_PARRAFO = re.compile(
    r'<p class="((?:parrafo|sangrado)[^"]*)"[^>]*>(.*?)</p>', re.S
)
RE_EXCLUIR_CLASE = re.compile(r"nota_pie|linkSubir|bloque")
RE_TAGS = re.compile(r"<[^>]+>")
RE_WS = re.compile(r"\s+")
RE_ARTNUM = re.compile(
    r"Artículo\s+(\d+)"
    r"(?:\s+(bis|ter|quáter|quater|quinquies|sexies|septies|octies|nonies|decies)\b)?",
    re.I,
)

ORD = {"primero": 1, "segundo": 2, "tercero": 3, "cuarto": 4, "quinto": 5,
       "sexto": 6, "séptimo": 7, "septimo": 7, "octavo": 8, "noveno": 9,
       "décimo": 10, "decimo": 10}
UNIT = {"uno": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5,
        "seis": 6, "siete": 7, "ocho": 8, "nueve": 9}
SP10 = {"diez": 10, "once": 11, "doce": 12, "trece": 13, "catorce": 14, "quince": 15,
        "dieciséis": 16, "dieciseis": 16, "diecisiete": 17, "dieciocho": 18, "diecinueve": 19,
        "veinte": 20, "veintiuno": 21, "veintidós": 22, "veintidos": 22, "veintitrés": 23,
        "veintitres": 23, "veinticuatro": 24, "veinticinco": 25, "veintiséis": 26,
        "veintiseis": 26, "veintisiete": 27, "veintiocho": 28, "veintinueve": 29}
TENS = {"treinta": 30, "cuarenta": 40, "cincuenta": 50, "sesenta": 60,
        "setenta": 70, "ochenta": 80, "noventa": 90, "ciento": 100, "cien": 100}


def parse_es_num(s: str) -> int | None:
    s = s.lower().strip()
    if s.isdigit():
        return int(s)
    if s in ORD: return ORD[s]
    if s in SP10: return SP10[s]
    if s in TENS: return TENS[s]
    if s in UNIT: return UNIT[s]
    # El re.split ya consume las "y"; los tokens restantes son solo numerales.
    parts = re.split(r"\s+y\s+|\s+", s)
    if len(parts) == 2:
        if parts[0] in TENS:
            b = UNIT.get(parts[1]) or SP10.get(parts[1])
            if b: return TENS[parts[0]] + b
        if parts[0] == "ciento":
            b = UNIT.get(parts[1]) or SP10.get(parts[1]) or TENS.get(parts[1])
            if b: return 100 + b
    # "ciento treinta y cinco" -> ["ciento", "treinta", "cinco"]
    if len(parts) == 3 and parts[0] == "ciento":
        tens = TENS.get(parts[1]); unit = UNIT.get(parts[2])
        if tens and unit: return 100 + tens + unit
    return None


def clean(s: str) -> str:
    return RE_WS.sub(" ", unescape(RE_TAGS.sub(" ", s))).strip()


def parse_articles(html: str) -> dict:
    arts = {}
    for m in RE_ARTICULO.finditer(html):
        header = m.group(1).strip()
        body = m.group(2)
        # Clave: los articulos base son int; las variantes (bis, ter, octies...)
        # se almacenan con clave string compuesta ("127 octies") para no pisar
        # al articulo base (art. 127 CP tiene 8 variantes bis..octies).
        key = None
        m_num = RE_ARTNUM.match(header)
        if m_num:
            base = int(m_num.group(1))
            suffix = m_num.group(2)
            if suffix:
                key = f"{base} {suffix.lower()}"
            else:
                key = base
        else:
            m_word = re.match(r"Artículo\s+(.+?)(?:\.|$)", header.split(".")[0])
            if m_word:
                w = re.sub(r"\s+bis\s*$", "", m_word.group(1).strip(), flags=re.I)
                base = parse_es_num(w)
                if base is not None:
                    key = base
        if key is None:
            continue
        paragraphs = []
        for pm in RE_PARRAFO.finditer(body):
            if RE_EXCLUIR_CLASE.search(pm.group(1)):
                continue
            txt = clean(pm.group(2))
            if txt:
                paragraphs.append(txt)
        if paragraphs:
            arts[key] = {"header": header, "text": "\n\n".join(paragraphs)}
    return arts


# Orden canonico de los sufijos latinos de articulos "bis/ter/...".
SUFFIX_ORDER = {
    "bis": 1, "ter": 2, "quater": 3, "quáter": 3, "quinquies": 4,
    "sexies": 5, "septies": 6, "octies": 7, "nonies": 8, "decies": 9,
}


def art_sort_key(key):
    """Ordena claves mixtas: el articulo base antes que sus variantes.

    Claves int (127) van antes que las str compuestas ("127 bis", "127 ter").
    """
    if isinstance(key, int):
        return (key, 0, "")
    parts = str(key).split(" ", 1)
    base = int(parts[0]) if parts[0].isdigit() else 0
    suffix = parts[1] if len(parts) > 1 else ""
    return (base, SUFFIX_ORDER.get(suffix.split(" ")[0], 99), suffix)


def expand_with_variants(articulos: list, arts: dict) -> list:
    """Para cada articulo base citado, incluye tambien sus variantes bis/ter/...

    Asi un rango numerico de TEMAS que cite el art. 127 arrastra 127 bis..octies
    que existen como entradas separadas con clave string.
    """
    variant_index: dict[int, list] = {}
    for k in arts:
        if isinstance(k, str):
            head = k.split(" ", 1)[0]
            if head.isdigit():
                variant_index.setdefault(int(head), []).append(k)
    result = []
    seen = set()
    for n in articulos:
        if n not in seen:
            result.append(n)
            seen.add(n)
        if isinstance(n, int):
            for vk in sorted(variant_index.get(n, []), key=art_sort_key):
                if vk not in seen:
                    result.append(vk)
                    seen.add(vk)
    return result


# Desarrollo pedagógico para temas cuyo articulado no está en el BOE consolidado
# (p.ej. Tema 5: los Tratados de la UE se publican en el DOUE, no en el BOE).
# Se añade al final del tema para que la regeneración lo conserve.
NOTAS_TEMA = {
    5: """DESARROLLO DEL TEMA — LA UNIÓN EUROPEA
(Los Tratados de la UE se publican en el DOUE, no en el BOE consolidado; este
desarrollo es un resumen pedagógico sobre el articulado citado de la CE.)

1. TRATADOS ORIGINARIOS (constitutivos)
- Tratado de París (1951): crea la Comunidad Europea del Carbón y del Acero
  (CECA); entra en vigor en 1952 y expira en 2002.
- Tratados de Roma (1957): crean la Comunidad Económica Europea (CEE) y la
  Comunidad Europea de la Energía Atómica (EURATOM). En vigor desde 1958.

2. TRATADOS MODIFICATIVOS
- Acta Única Europea (1986, en vigor 1987): impulsa el mercado interior.
- Tratado de Maastricht o Tratado de la Unión Europea (TUE) (1992, en vigor
  1993): crea la Unión Europea y la estructura de tres pilares; ciudadanía
  europea; unión económica y monetaria (base del euro).
- Tratado de Ámsterdam (1997, en vigor 1999): refuerza derechos y el espacio de
  libertad, seguridad y justicia.
- Tratado de Niza (2001, en vigor 2003): reforma institucional para la
  ampliación al Este.
- Tratado de Lisboa (2007, en vigor 1 de diciembre de 2009): sustituye la
  fallida Constitución Europea. Reorganiza los tratados en dos: el Tratado de la
  Unión Europea (TUE) y el Tratado de Funcionamiento de la UE (TFUE). Otorga
  valor jurídico vinculante a la Carta de los Derechos Fundamentales, atribuye
  personalidad jurídica única a la UE y crea la figura del Presidente permanente
  del Consejo Europeo y del Alto Representante para Asuntos Exteriores.

3. LAS INSTITUCIONES COMUNITARIAS (art. 13 TUE)
- Parlamento Europeo: representa a los ciudadanos; elegido por sufragio
  universal directo cada 5 años. Funciones legislativa (codecisión con el
  Consejo), presupuestaria y de control político. Sede en Estrasburgo.
- Consejo Europeo: reúne a los Jefes de Estado o de Gobierno; define las
  orientaciones y prioridades políticas generales. No ejerce función
  legislativa. Presidido por un Presidente permanente.
- Consejo (de la Unión Europea o Consejo de Ministros): reúne a los ministros
  de cada Estado por materias; ejerce, junto al Parlamento, las funciones
  legislativa y presupuestaria. Presidencia rotatoria semestral.
- Comisión Europea: órgano ejecutivo que representa el interés general de la UE;
  tiene el monopolio de la iniciativa legislativa, vela por el cumplimiento de
  los Tratados («guardiana de los Tratados») y ejecuta el presupuesto. Un
  Comisario por Estado; mandato de 5 años.
- Tribunal de Justicia de la Unión Europea (TJUE): garantiza el respeto del
  Derecho en la interpretación y aplicación de los Tratados. Sede en Luxemburgo.
- Banco Central Europeo (BCE): dirige la política monetaria de la zona euro y
  vela por la estabilidad de precios. Sede en Fráncfort.
- Tribunal de Cuentas: fiscaliza la legalidad y regularidad de los ingresos y
  gastos de la UE. Sede en Luxemburgo.

4. RELACIÓN CON LA CONSTITUCIÓN ESPAÑOLA
El art. 93 CE es la cláusula que permitió, mediante ley orgánica, autorizar la
adhesión de España a las Comunidades Europeas (1985, efectiva el 1 de enero de
1986) atribuyendo a la organización el ejercicio de competencias derivadas de la
Constitución. El art. 96 CE integra los tratados válidamente celebrados en el
ordenamiento interno.""",
}


# -------- composición de cada tema --------

def build_tema(num: int, titulo_oficial: str, bloques: list) -> str:
    parts = [
        f"TEMA {num} — TEMARIO OFICIAL DEL CUERPO DE AYUDANTES IIPP",
        f"Fuente: BOE-A-2024-20599 (Resolución de 2 de octubre de 2024, Subsecretaría)",
        "",
        "EPÍGRAFE OFICIAL DE LA CONVOCATORIA:",
        titulo_oficial,
        "",
        "─" * 60,
        "",
        "DESARROLLO LEGAL — TEXTO ÍNTEGRO DE LAS NORMAS CITADAS",
        "(Reproducción literal del BOE consolidado, art. 13 TRLPI)",
        "",
    ]
    if not bloques:
        parts.append("Este tema no tiene una norma legal directa asociada en el temario oficial.")
        parts.append("Material recomendado: bibliografía de psicología (DSM-5, manuales de psicología social), ")
        parts.append("apuntes de preparadora especializada, o búsqueda en repositorios académicos.")
        if num in NOTAS_TEMA:
            parts.append("")
            parts.append(NOTAS_TEMA[num])
        return "\n".join(parts)

    for ley_key, articulos in bloques:
        if ley_key not in LAWS:
            continue
        boe_id, ley_nombre = LAWS[ley_key]
        html = fetch_law(boe_id)
        if not html:
            parts.append(f"\n[{ley_nombre}: no descargado]\n")
            continue
        arts = parse_articles(html)
        if not arts:
            parts.append(f"\n[{ley_nombre}: 0 artículos parseados]\n")
            continue
        parts.append("")
        parts.append("═" * 60)
        parts.append(f"NORMA: {ley_nombre}")
        parts.append(f"Fuente: BOE consolidado, identificador {boe_id}")
        parts.append("═" * 60)

        if articulos == "all":
            keys = sorted(arts.keys(), key=art_sort_key)
        else:
            keys = expand_with_variants(articulos, arts)

        cited = 0
        for n in keys:
            if n in arts:
                parts.append("")
                parts.append(arts[n]["header"])
                parts.append("")
                parts.append(arts[n]["text"])
                cited += 1
        if cited == 0:
            parts.append(f"  [Ningún artículo encontrado para los rangos indicados]")
    if num in NOTAS_TEMA:
        parts.append("")
        parts.append("─" * 60)
        parts.append("")
        parts.append(NOTAS_TEMA[num])
    return "\n".join(parts)


def main():
    print(f"Asegurando descarga de {len(LAWS)} leyes...")
    for key, (boe_id, name) in LAWS.items():
        fetch_law(boe_id)
    print()

    print(f"Componiendo {len(TEMAS)} temas oficiales...")
    contents = {}
    stats = {}
    for num, (titulo, bloques) in TEMAS.items():
        text = build_tema(num, titulo, bloques)
        contents[num] = text
        stats[num] = (titulo[:60], len(text))

    # Genera el JS con merge sobre TEMARIO_CONTENT existente (M4 mantiene lo que haya)
    print(f"\nEscribiendo {OUT_JS}...")
    js_lines = [
        "// Temario oficial DESARROLLADO del Cuerpo de Ayudantes IIPP",
        "// Estructura: BOE-A-2024-20599 (Anexo II - Programa)",
        "// Articulado: BOE consolidado de cada ley citada (art. 13 TRLPI - dominio público)",
        "// Generado por pipeline_temario_oficial.py",
        "",
        "window.IIAPP = window.IIAPP || {};",
        "window.IIAPP.TEMARIO_CONTENT = window.IIAPP.TEMARIO_CONTENT || {};",
        "Object.assign(window.IIAPP.TEMARIO_CONTENT, {",
    ]
    for num in sorted(contents):
        js_lines.append(f"  {num}: {json.dumps(contents[num], ensure_ascii=False)},")
    js_lines.append("});")
    OUT_JS.write_text("\n".join(js_lines), encoding="utf-8")

    print(f"\n=== Resumen ===")
    total = sum(s[1] for s in stats.values())
    print(f"50 temas, {total:,} caracteres totales en {OUT_JS}")
    for num in sorted(stats):
        title, n = stats[num]
        print(f"  {num:>3}. {n:>7,} chars - {title}")


if __name__ == "__main__":
    main()
