"""Une oficial/apuntes/*.md en data/apuntes.json: {tema: [{t: título, x: texto}]}."""
import glob, json, os, re
AQUI = os.path.dirname(os.path.abspath(__file__))
sal = {}
for f in sorted(glob.glob(os.path.join(AQUI, "apuntes/*.md"))):
    partes = re.split(r"^# (.+)$", open(f, encoding="utf8").read(), flags=re.M)[1:]
    sal[str(int(os.path.basename(f)[:2]))] = [{"t": t.strip(), "x": x.strip()} for t, x in zip(partes[::2], partes[1::2])]
json.dump(sal, open(os.path.join(AQUI, "../data/apuntes.json"), "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
print({k: len(v) for k, v in sal.items()})
