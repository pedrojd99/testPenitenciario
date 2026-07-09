"""Pipeline de procesamiento de examenes oficiales IIPP.

Convierte un PDF oficial de la Secretaria General IIPP / ACAIP en JSON
estructurado listo para insertar en Supabase con is_official=true.

Pasos:
  1) descargar  - PDFs (test + supuestos + plantilla) con curl
  2) plantilla  - extraer respuestas correctas con pdftotext (siempre funciona)
  3) ocr        - convertir test escaneado a texto (necesita tesseract+pdftoppm)
  4) estructurar- enviar el texto a Claude para devolver JSON con preguntas+opciones
  5) cruzar     - marcar la opcion correcta segun la plantilla oficial
  6) validar    - reglas anti-error (4 opciones, frases prohibidas, etc.)
  7) explicar   - generar explicacion + iaFallo + cita del temario con Claude
  8) export     - JSON final por convocatoria

Uso tipico:
    python pipeline_oficial.py descargar OEP_2024
    python pipeline_oficial.py plantilla OEP_2024
    python pipeline_oficial.py ocr OEP_2024            # requiere tesseract
    python pipeline_oficial.py estructurar OEP_2024    # requiere ANTHROPIC_API_KEY
    python pipeline_oficial.py validar OEP_2024
    python pipeline_oficial.py todo OEP_2024           # encadena 1-7

Dependencias minimas:
    sistema:   curl, pdftotext (poppler-utils)
    OCR:       tesseract con paquete spa, pdftoppm (poppler-utils)
    IA:        ANTHROPIC_API_KEY env var, paquete anthropic (pip install anthropic)
    validacion no requiere nada extra
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import textwrap
from pathlib import Path

ROOT = Path(__file__).parent
SOURCES = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))


# ---------- utilidades ----------

def conv_dir(conv: str) -> Path:
    d = ROOT / conv
    d.mkdir(exist_ok=True)
    return d


def need(tool: str) -> None:
    if shutil.which(tool) is None:
        sys.exit(f"Falta '{tool}' en PATH. Instalalo antes de seguir.")


# ---------- 1) descargar ----------

def descargar(conv: str) -> None:
    need("curl")
    info = SOURCES["convocatorias"].get(conv)
    if not info:
        sys.exit(f"Convocatoria '{conv}' no esta en sources.json")
    out = conv_dir(conv)
    descargados = 0
    for kind, url in info["urls"].items():
        if not url:
            print(f"  · {kind}: URL no informada en sources.json (sigo)")
            continue
        dest = out / f"{kind}.pdf"
        print(f"  · descargando {kind} -> {dest.name}")
        try:
            subprocess.check_call([
                "curl", "-sSL", "-f", "-A", "Mozilla/5.0",
                "-o", str(dest), url,
            ])
            descargados += 1
        except subprocess.CalledProcessError as e:
            print(f"    ERROR descargando {kind}: {e}. Continuo.")
            if dest.exists():
                dest.unlink()
    print(f"OK descarga {conv}: {descargados} PDFs")


# ---------- 2) plantilla ----------

def _parse_plantilla_test(text: str) -> tuple[dict[int, str], dict[int, dict[int, str]]]:
    """Acepta el texto bruto de una plantilla y devuelve (test, supuestos)."""
    test_section, _, sup_section = text.partition("SEGUNDA PARTE")

    test: dict[int, str] = {}
    for m in re.finditer(r"\b(\d{1,3})\s+([A-D])\b", test_section):
        n = int(m.group(1))
        # first-wins: la primera aparicion de "N letra" es la valida; asi una
        # rejilla repetida (p.ej. leyenda) no pisa la respuesta real.
        if 1 <= n <= 130:
            test.setdefault(n, m.group(2))

    supuestos: dict[int, dict[int, str]] = {}
    current = None
    for line in sup_section.splitlines():
        # Marcadores de SUPUESTO con tolerancia OCR: "SUPUESTO 1", "SUPUEST 1",
        # "SUPUEST0 6" (la O leida como 0). Una linea puede tener varios marcadores.
        markers = re.findall(r"SUPUEST[O0]?\s*(\d+)", line)
        if markers:
            current = int(markers[0])
            for n in markers:
                supuestos.setdefault(int(n), {})
            continue
        if current is None:
            continue
        pairs = re.findall(r"\b([1-5])\s+([A-D])\b", line)
        if pairs:
            for i, (q, letter) in enumerate(pairs):
                supuestos.setdefault(current + i, {})[int(q)] = letter
    return test, supuestos


def _ocr_plantilla(pdf: Path) -> str:
    """Si pdftotext no extrae nada, hacer OCR de las paginas para obtener la rejilla.

    Optimizado para rejillas de respuestas: 600 DPI + PSM 4 (single column variable
    size) + char whitelist limitado a digitos, A-D y palabras frecuentes de plantilla.
    """
    if shutil.which("pdftoppm") is None or shutil.which("tesseract") is None:
        print(f"  · {pdf.name}: pdftotext devolvio vacio y no hay OCR disponible (saltando)")
        return ""
    print(f"  · {pdf.name}: PDF escaneado, ejecutando OCR @ 600 DPI con whitelist...")
    pages_dir = pdf.parent / f"_ocr_{pdf.stem}"
    pages_dir.mkdir(exist_ok=True)
    subprocess.check_call([
        "pdftoppm", "-r", "600", str(pdf), str(pages_dir / "p"), "-png"
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    chunks = []
    for png in sorted(pages_dir.glob("p-*.png")):
        txt_base = png.with_suffix("")
        subprocess.check_call([
            "tesseract", str(png), str(txt_base),
            "-l", "spa", "--psm", "4",
            "-c", "tessedit_char_whitelist=0123456789ABCDPREGUNTASDESV ",
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        chunks.append(txt_base.with_suffix(".txt").read_text(encoding="utf-8"))
    return "\n\n".join(chunks)


def extraer_plantilla(conv: str) -> dict:
    need("pdftotext")
    cdir = conv_dir(conv)

    # Compatibilidad con plantillas en un PDF unico O separadas (test/supuestos)
    candidates = [
        ("plantilla", cdir / "plantilla.pdf"),
        ("plantilla_supuestos", cdir / "plantilla_supuestos.pdf"),
    ]
    found = [(k, p) for k, p in candidates if p.exists()]
    if not found:
        sys.exit(f"Falta plantilla.pdf (o plantilla_supuestos.pdf) en {cdir}. Ejecuta `descargar {conv}` primero.")

    test_combined: dict[int, str] = {}
    supuestos_combined: dict[int, dict[int, str]] = {}
    for kind, pdf in found:
        raw_bytes = subprocess.check_output(
            ["pdftotext", "-layout", "-enc", "UTF-8", str(pdf), "-"]
        )
        text = raw_bytes.decode("utf-8", errors="replace")
        # Si la plantilla es escaneada (texto vacio o casi), pasar por OCR
        if len(text.strip()) < 100:
            text = _ocr_plantilla(pdf)
        t, s = _parse_plantilla_test(text)
        # Si la plantilla es la de supuestos, ignoramos el test (cuyos numeros 1-5 colisionarian)
        if kind == "plantilla_supuestos":
            # Tratamos todo el contenido como supuestos
            t_as_sup, s2 = _parse_plantilla_test("SEGUNDA PARTE" + text)
            for k, v in s2.items():
                supuestos_combined.setdefault(k, {}).update(v)
        else:
            for k, v in t.items():
                test_combined.setdefault(k, v)
            for k, v in s.items():
                supuestos_combined.setdefault(k, {}).update(v)

    info = SOURCES["convocatorias"][conv]
    out = {
        "convocatoria": conv,
        "examen_fecha": info.get("fecha_examen"),
        "fuente": info.get("fuente_principal"),
        "test_principales": {
            str(n): test_combined[n] for n in sorted(test_combined) if 1 <= n <= 120
        },
        "test_reserva": {
            str(n): test_combined[n] for n in sorted(test_combined) if 121 <= n <= 130
        },
        "supuestos": {
            str(s): supuestos_combined[s] for s in sorted(supuestos_combined) if 1 <= s <= 8
        },
    }
    dest = cdir / "plantilla.json"
    dest.write_text(json.dumps(out, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"OK plantilla -> {dest.name}: {len(out['test_principales'])} test "
          f"+ {len(out['test_reserva'])} reserva + "
          f"{sum(len(v) for v in out['supuestos'].values())} supuestos")
    return out


# ---------- 3) OCR del test ----------

def ocr_test(conv: str, dpi: int = 300) -> Path:
    need("pdftoppm")
    need("tesseract")
    pdf = conv_dir(conv) / "test.pdf"
    if not pdf.exists():
        sys.exit(f"Falta {pdf}. Ejecuta primero `descargar {conv}`.")

    pages_dir = conv_dir(conv) / "pages"
    pages_dir.mkdir(exist_ok=True)
    print(f"  · pdftoppm @ {dpi} DPI -> {pages_dir.name}/")
    subprocess.check_call([
        "pdftoppm", "-r", str(dpi), str(pdf), str(pages_dir / "p"), "-png",
    ])

    pages = sorted(pages_dir.glob("p-*.png"))
    print(f"  · {len(pages)} paginas, ejecutando tesseract -l spa")
    full_text = []
    for png in pages:
        txt_base = png.with_suffix("")  # tesseract anade .txt
        subprocess.check_call([
            "tesseract", str(png), str(txt_base), "-l", "spa", "--psm", "6",
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        full_text.append((txt_base.with_suffix(".txt")).read_text(encoding="utf-8"))

    raw = "\n\n".join(full_text)
    # limpieza basica: cabeceras repetidas, numeros de pagina sueltos
    raw = re.sub(r"MINISTERIO\s+DEL INTERIOR.{0,200}?PENITENCIARIAS", "", raw, flags=re.S)
    raw = re.sub(r"\n\s*\d+\s*\n", "\n", raw)
    raw = re.sub(r"\n{3,}", "\n\n", raw)

    out = conv_dir(conv) / "test_ocr.txt"
    out.write_text(raw, encoding="utf-8")
    print(f"OK OCR -> {out.name} ({len(raw)} chars)")
    return out


# ---------- 4) estructurar con Claude ----------

PROMPT_ESTRUCTURAR = textwrap.dedent("""
    Eres un asistente que extrae preguntas tipo test de un examen oficial de
    oposicion. Recibiras texto bruto OCR de un PDF escaneado. Tu tarea es
    devolver un JSON estricto con las preguntas detectadas.

    Reglas:
    - Cada pregunta tiene un numero (1-120 normalmente), un enunciado y 4 opciones (A/B/C/D).
    - Si el OCR introdujo errores tipograficos obvios (ñ -> n, tildes perdidas)
      corrigelos. NO inventes contenido. Si una pregunta es ilegible omitela.
    - Devuelve SOLO JSON, sin texto antes ni despues, en este formato exacto:

    {{
      "preguntas": [
        {{"num": 1, "text": "...", "options": [
          {{"letter":"A","text":"..."}},
          {{"letter":"B","text":"..."}},
          {{"letter":"C","text":"..."}},
          {{"letter":"D","text":"..."}}
        ]}},
        ...
      ]
    }}

    Texto OCR a procesar:
    ----------
    {chunk}
    ----------
""").strip()


def _claude_call(prompt: str, model: str = "claude-sonnet-4-6", max_tokens: int = 8000) -> str:
    try:
        from anthropic import Anthropic
    except ImportError:
        sys.exit("Falta paquete: pip install anthropic")
    client = Anthropic()
    resp = client.messages.create(
        model=model,
        max_tokens=max_tokens,
        messages=[{"role": "user", "content": prompt}],
    )
    return resp.content[0].text


def _strip_json_fences(s: str) -> str:
    """Quita fences markdown ```/```json que a veces envuelven la salida."""
    s = s.strip()
    if s.startswith("```"):
        s = re.sub(r"^```(?:json)?\s*", "", s)
        s = re.sub(r"\s*```$", "", s)
    return s.strip()


def estructurar(conv: str, chunk_chars: int = 12000, overlap: int = 500) -> None:
    txt_path = conv_dir(conv) / "test_ocr.txt"
    if not txt_path.exists():
        sys.exit(f"Falta {txt_path}. Ejecuta primero `ocr {conv}`.")
    raw = txt_path.read_text(encoding="utf-8")

    # divide en bloques manejables, intentando cortar en linea en blanco.
    # Solapa 'overlap' chars entre chunks para no partir preguntas por la mitad.
    chunks: list[str] = []
    cursor = 0
    while cursor < len(raw):
        end = min(cursor + chunk_chars, len(raw))
        if end < len(raw):
            blank = raw.rfind("\n\n", cursor, end)
            if blank > cursor + chunk_chars // 2:
                end = blank
        chunks.append(raw[cursor:end])
        if end >= len(raw):
            break
        cursor = max(end - overlap, cursor + 1)

    print(f"  · {len(chunks)} chunks -> Claude Sonnet 4.6")
    all_questions: list[dict] = []
    for i, chunk in enumerate(chunks, 1):
        print(f"    chunk {i}/{len(chunks)} ({len(chunk)} chars)...")
        data = None
        for intento in range(2):
            out = _strip_json_fences(_claude_call(PROMPT_ESTRUCTURAR.format(chunk=chunk)))
            try:
                data = json.loads(out)
                break
            except json.JSONDecodeError as e:
                if intento == 0:
                    print(f"      WARN chunk {i} no es JSON valido, reintento: {e}")
                else:
                    print(f"      WARN chunk {i} descartado tras reintento: {e}")
        if data:
            all_questions.extend(data.get("preguntas", []))

    # dedup por num (el solape de chunks puede repetir preguntas)
    seen, dedup = set(), []
    for q in all_questions:
        num = q.get("num")
        if num is None or num in seen:
            continue
        seen.add(num)
        dedup.append(q)

    out_path = conv_dir(conv) / "preguntas_raw.json"
    out_path.write_text(
        json.dumps({"preguntas": dedup}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"OK estructurar -> {out_path.name}: {len(dedup)} preguntas extraidas")


# ---------- 5) cruzar plantilla + 6) validar ----------

BANNED_PHRASES = [
    "todas las anteriores", "ninguna de las anteriores",
    "a y b son correctas", "ninguna es correcta",
]


def cruzar_y_validar(conv: str) -> None:
    plantilla_path = conv_dir(conv) / "plantilla.json"
    raw_path = conv_dir(conv) / "preguntas_raw.json"
    if not plantilla_path.exists() or not raw_path.exists():
        sys.exit("Faltan plantilla.json o preguntas_raw.json. Ejecuta los pasos previos.")

    plantilla = json.loads(plantilla_path.read_text(encoding="utf-8"))
    raw = json.loads(raw_path.read_text(encoding="utf-8"))

    test_correct = plantilla.get("test_principales", {})
    final = []
    skipped = []

    for q in raw["preguntas"]:
        num = q.get("num")
        correct = test_correct.get(str(num))
        if correct is None:
            skipped.append((num, "no aparece en plantilla"))
            continue

        # validar 4 opciones, sin frases prohibidas, longitud razonable
        opts = q.get("options", [])
        if len(opts) != 4 or {o["letter"] for o in opts} != {"A", "B", "C", "D"}:
            skipped.append((num, "no tiene exactamente A/B/C/D"))
            continue
        if any(any(b in o["text"].lower() for b in BANNED_PHRASES) for o in opts):
            skipped.append((num, "frase prohibida en opciones"))
            continue
        if any(len(o["text"]) > 250 for o in opts):
            skipped.append((num, "opcion demasiado larga (>250 char)"))
            continue
        if len(q.get("text", "")) < 15:
            skipped.append((num, "enunciado demasiado corto"))
            continue

        final.append({
            "num": num,
            "text": q["text"],
            "options": opts,
            "correct": correct,
            "source": f"oficial_{conv.lower()}",
            "exam_year": int(conv.split("_")[-1]) if conv.split("_")[-1].isdigit() else None,
        })

    out_path = conv_dir(conv) / "preguntas_validadas.json"
    out_path.write_text(
        json.dumps({"preguntas": final}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"OK validar -> {out_path.name}: {len(final)} OK, {len(skipped)} descartadas")
    if skipped:
        print("  Descartes:")
        for num, motivo in skipped[:10]:
            print(f"    · {num}: {motivo}")
        if len(skipped) > 10:
            print(f"    · ... y {len(skipped)-10} mas")


# ---------- 7) explicar (genera explicacion + iaFallo + cita temario) ----------

PROMPT_EXPLICAR = textwrap.dedent("""
    Eres un preparador de oposiciones a Instituciones Penitenciarias con 15
    anos de experiencia. Recibes una pregunta oficial con su respuesta correcta
    marcada y debes producir el material pedagogico para integrarla en una app
    de tests.

    Devuelve SOLO JSON con este formato exacto:

    {{
      "explanation": "Explicacion pedagogica de por que la correcta es correcta (1-2 frases). Puedes usar <b>negrita</b> en HTML.",
      "iaFallo": {{
        "X": "Razonamiento sobre por que un opositor habria marcado X erroneamente y como evitar el fallo",
        "Y": "...",
        "Z": "..."
      }},
      "temarioText": "Cita literal del articulo o fragmento del temario que justifica la respuesta",
      "temarioHighlight": "subcadena exacta de temarioText (5-15 palabras) que es la clave para acertar",
      "temarioSource": "Art. X.Y · Tema N · Bloque M",
      "module": 1|2|3|4,
      "topic": numero_de_tema_1_a_50,
      "difficulty": 1|2|3
    }}

    Reglas:
    - iaFallo debe tener exactamente las 3 letras incorrectas (las que no son la
      respuesta correcta).
    - temarioHighlight DEBE ser una subcadena literal de temarioText.
    - temarioSource debe citar la norma legal exacta (Art X CE / LOGP / RP / CP).
    - module: 1=Org. Estado, 2=Penal, 3=Penitenciario, 4=Conducta Humana.

    Pregunta a documentar:
    Numero: {num}
    Enunciado: {text}
    Opciones:
    {opts}
    Correcta: {correct}
""").strip()


# Claves que el modelo puede aportar en `explicar`. NUNCA se sobrescriben
# num/text/options/correct/source/exam_year (vienen validados de la plantilla).
EXTRA_KEYS = {
    "explanation", "temarioText", "temarioHighlight", "temarioSource",
    "iaFallo", "module", "topic", "difficulty",
}


def _validar_extra(q: dict, extra: dict) -> tuple[dict | None, str]:
    """Filtra a claves permitidas y valida invariantes. Devuelve (extra_ok, motivo)."""
    filtered = {k: v for k, v in extra.items() if k in EXTRA_KEYS}
    module = filtered.get("module")
    if not isinstance(module, int) or not (1 <= module <= 4):
        return None, f"module invalido: {module!r}"
    topic = filtered.get("topic")
    if not isinstance(topic, int) or not (1 <= topic <= 50):
        return None, f"topic invalido: {topic!r}"
    difficulty = filtered.get("difficulty")
    if not isinstance(difficulty, int) or not (1 <= difficulty <= 3):
        return None, f"difficulty invalido: {difficulty!r}"
    ia = filtered.get("iaFallo")
    incorrectas = {o["letter"] for o in q["options"]} - {q["correct"]}
    if not isinstance(ia, dict) or set(ia.keys()) != incorrectas:
        return None, f"iaFallo debe cubrir exactamente {sorted(incorrectas)}, trae {sorted(ia) if isinstance(ia, dict) else ia!r}"
    return filtered, ""


def explicar(conv: str, limit: int | None = None) -> None:
    import time
    try:
        from anthropic import APIStatusError
    except ImportError:
        APIStatusError = None

    val_path = conv_dir(conv) / "preguntas_validadas.json"
    if not val_path.exists():
        sys.exit("Falta preguntas_validadas.json. Ejecuta `cruzar` antes.")
    data = json.loads(val_path.read_text(encoding="utf-8"))
    preguntas = data["preguntas"]
    if limit:
        preguntas = preguntas[:limit]

    out_path = conv_dir(conv) / "preguntas_finales.json"

    def guardar(items: list) -> None:
        out_path.write_text(
            json.dumps({"preguntas": items}, indent=2, ensure_ascii=False),
            encoding="utf-8",
        )

    print(f"  · {len(preguntas)} preguntas -> generando explicacion con Claude")
    enriched = []
    for i, q in enumerate(preguntas, 1):
        opts_str = "\n    ".join(f"{o['letter']}: {o['text']}" for o in q["options"])
        prompt = PROMPT_EXPLICAR.format(
            num=q["num"], text=q["text"], opts=opts_str, correct=q["correct"]
        )
        out = None
        for intento in range(4):
            try:
                out = _claude_call(prompt, max_tokens=2000)
                break
            except Exception as e:  # noqa: BLE001 - boundary con la API
                if APIStatusError is not None and isinstance(e, APIStatusError) and intento < 3:
                    espera = 2 ** intento
                    print(f"      APIStatusError pregunta {q['num']}, backoff {espera}s")
                    time.sleep(espera)
                    continue
                print(f"      WARN pregunta {q['num']}: llamada fallida: {e}")
                break
        if out is None:
            continue
        try:
            extra = json.loads(_strip_json_fences(out))
        except json.JSONDecodeError as e:
            print(f"      WARN pregunta {q['num']}: JSON invalido: {e}")
            continue
        extra_ok, motivo = _validar_extra(q, extra)
        if extra_ok is None:
            print(f"      WARN pregunta {q['num']} descartada: {motivo}")
            continue
        enriched.append({**q, **extra_ok, "id": f"q-of-{conv}-{q['num']:03d}"})
        if i % 20 == 0:
            guardar(enriched)
            print(f"    {i}/{len(preguntas)} hechas (guardado incremental)")

    guardar(enriched)
    print(f"OK explicar -> {out_path.name}: {len(enriched)} listas para insertar")


# ---------- export al formato questions.js ----------

def export_questions_js(conv: str) -> None:
    src = conv_dir(conv) / "preguntas_finales.json"
    if not src.exists():
        sys.exit("Falta preguntas_finales.json. Ejecuta `explicar` antes.")
    data = json.loads(src.read_text(encoding="utf-8"))

    lines = ["// Preguntas oficiales " + conv,
             "// Generado por pipeline_oficial.py",
             "",
             "window.IIAPP = window.IIAPP || {};",
             "window.IIAPP.OFFICIAL_QUESTIONS = window.IIAPP.OFFICIAL_QUESTIONS || [];",
             "window.IIAPP.OFFICIAL_QUESTIONS.push("]
    chunks = []
    for q in data["preguntas"]:
        chunks.append("  " + json.dumps({
            "id": q["id"],
            "module": q["module"],
            "topic": q["topic"],
            "text": q["text"],
            "options": q["options"],
            "correct": q["correct"],
            "explanation": q["explanation"],
            "iaFallo": q["iaFallo"],
            "temarioText": q["temarioText"],
            "temarioHighlight": q["temarioHighlight"],
            "temarioSource": q["temarioSource"],
            "difficulty": q["difficulty"],
            "source": q["source"],
            "examYear": q.get("exam_year"),
        }, ensure_ascii=False))
    lines.append(",\n".join(chunks))
    lines.append(");")
    dest = conv_dir(conv) / f"questions-{conv.lower()}.js"
    dest.write_text("\n".join(lines), encoding="utf-8")
    print(f"OK export -> {dest.name}: copialo a iaiipp/data/ para que la app lo cargue")


# ---------- orchestrador ----------

STEPS = {
    "descargar": descargar,
    "plantilla": lambda c: extraer_plantilla(c),
    "ocr": lambda c: ocr_test(c),
    "estructurar": estructurar,
    "validar": cruzar_y_validar,
    "explicar": lambda c: explicar(c),
    "export": export_questions_js,
}


def todo(conv: str) -> None:
    for name in ["descargar", "plantilla", "ocr", "estructurar", "validar", "explicar", "export"]:
        print(f"\n=== {name} ===")
        STEPS[name](conv)


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("paso", choices=list(STEPS) + ["todo"])
    p.add_argument("convocatoria", help="ej: OEP_2024")
    args = p.parse_args()
    if args.paso == "todo":
        todo(args.convocatoria)
    else:
        STEPS[args.paso](args.convocatoria)


if __name__ == "__main__":
    main()
