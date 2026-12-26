"""Convierte oficial/texto/<anio>.json en data/oficial/<anio>.json.

A cada pregunta le añade el tema del programa, el artículo del BOE que la
responde (cuando se puede determinar) y un aviso si ese artículo cambió después
de la fecha del examen, porque entonces la plantilla oficial puede no valer hoy.

Uso: python oficial/enlaza.py
"""
import collections, glob, json, math, os, re, unicodedata

from revisa_temas import REVISION

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
VACIAS = set("""de la el en los las del que y a o se por con un una al su sus lo no para como es son sera seran
segun siguiente siguientes respuesta incorrecta correcta senale indique articulo ley real decreto organica reglamento
cual cuales esta este estos entre sobre sin ser ha han the conforme acuerdo establecido dispuesto establece tenor
relacion adelante dia ano octubre noviembre diciembre enero febrero marzo abril mayo junio julio agosto septiembre
interno interna internos internas penitenciario penitenciaria aprueba espanola""".split())


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def raices(s):
    return [w[:7] for w in re.findall(r"[a-z]{3,}|\d+", norm(s)) if w not in VACIAS]


LEYES = {}
for f in glob.glob(os.path.join(RAIZ, "data/leyes/*.json")):
    d = json.load(open(f, encoding="utf8"))
    LEYES[d["sigla"]] = d
TEMAS = json.load(open(os.path.join(RAIZ, "data/temas.json"), encoding="utf8"))
BLOQUE = {t: b["n"] for b in TEMAS["bloques"] for t in b["temas"]}

# Menciones a una norma -> sigla. El orden importa: lo más específico, primero.
NOMBRES = [
    (r"habeas corpus|6/1984", "LOHC"), (r"782/2001", "RDLAB"), (r"840/2011", "RDTBC"), (r"122/2015", "RDTPFE"),
    (r"207/2024|estructura organica basica del ministerio del interior", "RDMIR"),
    (r"1201/1981|1981.{0,40}reglamento penitenciario", "RP81"), (r"364/1995", "RGI"), (r"365/1995", "RSA"),
    (r"33/1986|regimen disciplinario de los funcionarios", "RDDIS"), (r"\bRDDIS\b", "RDDIS"),
    (r"23/2014|reconocimiento mutuo", "L23"), (r"45/2015|\bvoluntariado\b", "LVOL"), (r"19/2013|transparencia, acceso", "LTBG"),
    (r"3/2007|igualdad efectiva", "LOI"), (r"1/2004|violencia de genero", "LOVG"), (r"39/2006|dependencia", "LDEP"),
    (r"1/2013|personas con discapacidad", "LGD"), (r"203/2021", "RDE"), (r"53/1984|incompatibilidades", "LINC"),
    (r"30/1984", "L30"), (r"985/2005", "OINT"), (r"36/1977", "L36"), (r"39/1970", "L39"), (r"9/2017|contratos del sector publico|ley de contratos|\blcsp\b", "LCSP"),
    (r"reglamento del senado", "RS"), (r"reglamento del congreso", "RCD"), (r"2/2012|estabilidad presupuestaria", "LOEP"), (r"47/2003|general presupuestaria|\blgp\b", "LGP"),
    (r"50/1981|estatuto organico del ministerio fiscal", "EOMF"), (r"50/1997|ley del gobierno", "LGOB"), (r"3/1981|defensor del pueblo", "LODP"),
    (r"2/1979|organica del tribunal constitucional|\blotc\b", "LOTC"), (r"6/1985|organica del poder judicial|\blopj\b", "LOPJ"),
    (r"5/2015|estatuto basico del empleado|\btrebep\b|\bebep\b", "TREBEP"), (r"39/2015|procedimiento administrativo comun|\blpac(?:ap)?\b", "LPAC"),
    (r"40/2015|regimen juridico del sector publico|\blrjsp\b", "LRJSP"), (r"enjuiciamiento criminal|\blecrim\b", "LECRIM"),
    (r"1/1979|general penitenciaria|\blogp\b", "LOGP"), (r"codigo penal|10/1995", "CP"),
    (r"reglamento penitenciario|190/1996", "RP"), (r"constitucion|\bce\b", "CE"),
]
AJENAS = r"convenio colectivo|tratado de la union|\btue\b|\btfue\b|muface|instruccion \d|reglamento \(ue\)|directiva|codigo civil|reglas minimas|reglas penitenciarias|reglas nelson|convenio europeo"


def fila(a):
    return raices((a["t"] or "") + " " + a["x"])


INDICE = {}
for s, d in LEYES.items():
    docs = [collections.Counter(fila(a)) for a in d["arts"]]
    df = collections.Counter(w for c in docs for w in c)
    INDICE[s] = (docs, df, sum(sum(c.values()) for c in docs) / max(1, len(docs)))
DFG = collections.Counter()
for docs, df, _ in INDICE.values():
    DFG.update(df)
NG = sum(len(i[0]) for i in INDICE.values())


def puntua(consulta, sigla):
    docs, _, media = INDICE[sigla]
    q = set(consulta)
    pesos = {w: math.log(1 + (NG - DFG[w] + .5) / (DFG[w] + .5)) for w in q if DFG[w]}
    total = sum(pesos.values()) or 1
    r = []
    for i, c in enumerate(docs):
        largo = sum(c.values())
        s = cubierto = 0
        for w, p in pesos.items():
            if c[w]:
                s += p * c[w] * 2.2 / (c[w] + 1.2 * (.4 + .6 * largo / media))
                cubierto += p
        r.append((s, cubierto / total, i))
    return sorted(r, reverse=True)[:3]


def leyes_en(texto):
    t = norm(texto)
    hay = []
    for patron, sigla in NOMBRES:
        m = re.search(patron, t)
        if m and sigla in LEYES and sigla not in [h[1] for h in hay]:
            hay.append((m.start(), sigla))
    return [s for _, s in sorted(hay)]


def busca_art(sigla, n):
    n = re.sub(r"\s+", " ", n.lower())
    for a in LEYES[sigla]["arts"]:
        if str(a["n"]).lower() == n:
            return a


def enlaza(enunciado, opciones, correcta, caso=""):
    """Devuelve (sigla, articulo, seguro)."""
    sol = opciones[correcta]
    leyes = leyes_en(enunciado)
    refs = re.findall(r"(?:art[íi]culos?|arts?\.)\s*(\d+(?:\s(?:bis|ter|quater|quáter))?)", enunciado, re.I)
    if refs and leyes:
        # La norma citada más cerca (después) del número de artículo
        pos = re.search(r"(?:art[íi]culos?|arts?\.)\s*\d", enunciado, re.I).start()
        orden = leyes_en(enunciado[pos:]) or leyes
        for s in orden + leyes:
            a = busca_art(s, refs[0])
            if a and len(a["x"]) > 40:
                return s, a, True
    negativa = re.search(r"incorrecta|\bNO\b|falsa|excepto|salvo la", enunciado)
    texto = enunciado + " " + (" ".join(opciones.values()) if negativa else sol + " " + sol)
    consulta = raices(texto)
    if re.search(AJENAS, norm(enunciado)) and not leyes:
        return None
    # También puede citar la norma solo en la opción correcta
    en_sol = leyes_en(sol)
    ref_sol = re.search(r"art[íi]culo\s*(\d+)", sol, re.I)
    if ref_sol and (en_sol or leyes):
        a = busca_art((en_sol or leyes)[0], ref_sol[1])
        if a and len(a["x"]) > 40:
            return (en_sol or leyes)[0], a, True
    cand = leyes[:2] or list(LEYES)
    mejor = []
    for s in cand:
        mejor += [(p, c, s, i) for p, c, i in puntua(consulta, s)]
    mejor.sort(reverse=True)
    if not mejor:
        return None
    p, cob, s, i = mejor[0]
    margen = p / (mejor[1][0] or 1) if len(mejor) > 1 else 9
    nucleo = s in ("RP", "CP", "LOGP", "LECRIM", "CE", "TREBEP")
    umbral = .52 if leyes else .66 if nucleo else .8
    if cob >= umbral and (margen > 1.06 or cob > umbral + .12):
        return s, LEYES[s]["arts"][i], False
    return None


def en_rango(n, rango):
    if rango == "*":
        return 2
    v = int(re.match(r"\d+", str(n))[0]) if re.match(r"\d+", str(n)) else None
    if v is None:
        return 0
    for tramo in rango.split(","):
        a, _, b = tramo.partition("-")
        if int(re.match(r"\d+", a)[0]) <= v <= int(re.match(r"\d+", b or a)[0]):
            return 3 if b != a else 4
    return 0


EPI = {int(n): collections.Counter(raices(t["corto"] + " " + t["epigrafe"])) for n, t in TEMAS["temas"].items()}
DFE = collections.Counter(w for c in EPI.values() for w in c)
CONDUCTA = {
    48: r"condicionamiento|skinner|pavlov|bandura|reforza|castigo positivo|modelado|entrevista|test\b|evaluaci[oó]n (?:psicol|de la conducta)|t[eé]cnicas? de evaluaci|observaci[oó]n (?:natural|conductual)|emoci|conducta humana|cognitiv|aprendizaje|motivaci|personalidad|autorregistro|psicofisiol",
    49: r"prisionizaci|subcultura|goffman|clemmer|c[oó]digo del (?:interno|recluso)|instituci[oó]n total|hacinamiento|masificaci|lenguaje|jerga|tatuaje|organizaci[oó]n social",
    50: r"habilidad(?:es)? social|asertiv|adicci|adictiv|drogodep|droga|craving|toxicoman|abstinencia|comunicaci[oó]n no verbal|escucha activa|empat|resoluci[oó]n de conflicto|comportamiento social|estereotip|prejuicio|deshabituaci",
}


def tema_de(enunciado, opciones, correcta, enlace):
    texto = enunciado + " " + " ".join(opciones.values())
    if not enlace or not enlace[2]:
        votos = {t: len(set(re.findall(p, texto.lower()))) for t, p in CONDUCTA.items()}
        t, v = max(votos.items(), key=lambda x: x[1])
        if v and not leyes_en(enunciado) and not re.search(r"reglamento penitenciario|c[oó]digo penal|ley ", enunciado, re.I):
            return t
        if re.search(r"dactil|huella|delta|crestas papilares", texto, re.I):
            return 46
        if re.search(r"tratado de la uni[oó]n|\bTUE\b|\bTFUE\b|consejo europeo|parlamento europeo|comisi[oó]n europea|tribunal de justicia de la uni", texto, re.I):
            return 5
        if re.search(r"convenio colectivo", enunciado, re.I):
            return 8
        if re.search(r"reglas (?:m[ií]nimas|penitenciarias europeas|nelson|mandela)|consejo de europa|naciones unidas|comit[eé] .*tortura", texto, re.I):
            return 28
    lex = collections.Counter()
    for w in set(raices(enunciado + " " + opciones[correcta])):
        for t, c in EPI.items():
            if w in c:
                lex[t] += math.log(51 / DFE[w])
    if enlace:
        s, a, _ = enlace
        if s in ("RS", "RCD"):
            return 1
        cand = {}
        for n, t in TEMAS["temas"].items():
            for sig, rango in t["leyes"]:
                if sig == s:
                    r = en_rango(a["n"], rango)
                    if r:
                        cand[int(n)] = max(cand.get(int(n), 0), r)
        if cand:
            return max(cand, key=lambda t: (cand[t] * 1.5 + lex[t], -t))
    if lex:
        t, v = lex.most_common(1)[0]
        if v > 3:
            return t
    for s in leyes_en(enunciado):
        for n, t in TEMAS["temas"].items():
            if any(sig == s for sig, _ in t["leyes"]):
                return int(n)
    return None


def convierte(p, pid, fecha, caso=""):
    e = enlaza(p["enunciado"], p["opciones"], p["correcta"], caso)
    t = tema_de(p["enunciado"], p["opciones"], p["correcta"], e)
    r = {"id": pid, "n": p["n"], "enunciado": p["enunciado"],
         "opciones": [{"letra": k, "texto": v} for k, v in p["opciones"].items()], "correcta": p["correcta"]}
    if t:
        r["tema"] = t
        r["bloque"] = BLOQUE[t]
    if e:
        s, a, seguro = e
        r["ley"], r["art"] = s, str(a["n"])
        if seguro:
            r["cita"] = True
        if a["f"] and str(a["f"]) > fecha.replace("-", ""):
            r["cambio"] = str(a["f"])
    if p.get("reserva"):
        r["reserva"] = True
    if pid in REVISION:
        r["tema"], quitar = REVISION[pid]
        r["bloque"] = BLOQUE[r["tema"]]
        if quitar:
            for k in ("ley", "art", "cita", "cambio"):
                r.pop(k, None)
    return r


if __name__ == "__main__":
    os.makedirs(os.path.join(RAIZ, "data/oficial"), exist_ok=True)
    indice = []
    for f in sorted(glob.glob(os.path.join(RAIZ, "oficial/texto/*.json"))):
        d = json.load(open(f, encoding="utf8"))
        y = d["anio"][2:]
        test = [convierte(p, f"o{y}-t-{p['n']:03d}", d["fecha"]) for p in d["test"]]
        sup = [{"n": s["n"], "caso": s["caso"], "preguntas": [
            convierte(p, f"o{y}-s{s['n']}-{p['n']}", d["fecha"], s["caso"]) for p in s["preguntas"]]} for s in d["supuestos"]]
        for s in sup:  # una pregunta de supuesto sin tema propio hereda el dominante del caso
            c = collections.Counter(p["tema"] for p in s["preguntas"] if "tema" in p)
            for p in s["preguntas"]:
                if "tema" not in p and c:
                    p["tema"] = c.most_common(1)[0][0]
                    p["bloque"] = BLOQUE[p["tema"]]
        completo = len([p for p in test if "reserva" not in p]) == 120 and len(sup) == 8 and all(len(s["preguntas"]) == 5 for s in sup)
        out = {"anio": d["anio"], "nombre": d["nombre"], "fecha": d["fecha"], "completo": completo, "test": test, "supuestos": sup}
        json.dump(out, open(os.path.join(RAIZ, f"data/oficial/{d['anio']}.json"), "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
        tod = test + [p for s in sup for p in s["preguntas"]]
        print(d["anio"], "completo" if completo else "parcial", len(tod), "| con artículo", sum("art" in p for p in tod), "(cita expresa", sum("cita" in p for p in tod),
              ") | sin tema", sum("tema" not in p for p in tod), "| norma cambiada", sum("cambio" in p for p in tod))
        indice.append({k: out[k] for k in ("anio", "nombre", "fecha", "completo")} | {"test": len(test), "supuestos": len(sup)})
    json.dump(indice, open(os.path.join(RAIZ, "data/oficial/indice.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)
