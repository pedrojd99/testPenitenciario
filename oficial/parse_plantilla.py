"""Convierte la plantilla oficial OEP 2024 (PDF) en JSON estructurado.

Uso: python parse_plantilla.py
Salida: oep2024-plantilla.json con todas las respuestas oficiales del examen.
"""

import json
import re
import subprocess
from pathlib import Path

PDF = Path(__file__).parent / "oep2024-plantilla.pdf"
OUT = Path(__file__).parent / "oep2024-plantilla.json"

text = subprocess.check_output(
    ["pdftotext", "-layout", str(PDF), "-"], text=True, encoding="utf-8"
)

# 1) Test principal: 120 preguntas + 3 reserva, formato "<num> <letra>" en columnas
test_answers = {}
test_section, _, supuestos_section = text.partition("SEGUNDA PARTE")

for match in re.finditer(r"\b(\d{1,3})\s+([A-D])\b", test_section):
    num = int(match.group(1))
    letter = match.group(2)
    if 1 <= num <= 123:
        test_answers[num] = letter

# 2) Supuestos: 8 supuestos × 5 preguntas
supuestos = {}
current_supuesto = None
for line in supuestos_section.splitlines():
    m_sup = re.match(r"\s*SUPUESTO\s+(\d+)", line)
    if m_sup:
        current_supuesto = int(m_sup.group(1))
        supuestos.setdefault(current_supuesto, {})
        continue
    if current_supuesto is None:
        continue
    # Lineas tipo "1  B          1  A          1  C          1  C"
    pairs = re.findall(r"\b([1-5])\s+([A-D])\b", line)
    if pairs:
        # Cuando aparecen 4 pares en una linea, son 4 supuestos consecutivos.
        # Asumimos que el bloque actual y los 3 siguientes ya estan numerados.
        for i, (q, letter) in enumerate(pairs):
            target_supuesto = current_supuesto + i
            supuestos.setdefault(target_supuesto, {})[int(q)] = letter

result = {
    "convocatoria": "OEP 2024",
    "examen_fecha": "2025-02-02",
    "fuente": "ACAIP - plantilla oficial Tribunal IIPP",
    "test": {
        "preguntas_principales": {
            str(n): test_answers[n] for n in sorted(test_answers) if n <= 120
        },
        "preguntas_reserva": {
            str(n): test_answers[n] for n in sorted(test_answers) if 121 <= n <= 123
        },
    },
    "supuestos": {
        str(s): supuestos[s] for s in sorted(supuestos) if 1 <= s <= 8
    },
}

OUT.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"Escrito: {OUT}")
print(f"Test principales: {len(result['test']['preguntas_principales'])}")
print(f"Preguntas reserva: {len(result['test']['preguntas_reserva'])}")
print(f"Supuestos: {len(result['supuestos'])} (con {sum(len(v) for v in result['supuestos'].values())} preguntas)")
