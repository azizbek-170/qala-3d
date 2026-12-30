"""Uchburchaklarni video karta keshiga qulay tartibda qayta teradi (shakl o'zgarmaydi)."""
import sys, json, numpy as np
D = sys.argv[1]; J = json.load(open(D+'/model.json')); B = bytearray(open(D+'/model.bin', 'rb').read())
def kesh(F, n=16):
    q, m = [], 0
    for v in F.reshape(-1):
        if v not in q: m += 1; q.append(v); q[:] = q[-n:]
    return m/len(F)
def tart(F, n=16):
    nb = {}
    for t, f in enumerate(F.tolist()):
        for v in f: nb.setdefault(v, []).append(t)
    qol = np.ones(len(F), bool); q, chiq, keyin = [], [], 0; Fl = F.tolist()
    while len(chiq) < len(Fl):
        eng, b = None, -1
        for i, v in enumerate(q):
            for t in nb[v]:
                if qol[t]:
                    s = sum((2+q.index(w)/n) if w in q else 0 for w in Fl[t])+1.5/ sum(qol[x] for x in nb[v])
                    if s > b: eng, b = t, s
        if eng is None:
            while not qol[keyin]: keyin += 1
            eng = keyin
        qol[eng] = False; chiq.append(eng)
        for v in Fl[eng]:
            if v in q: q.remove(v)
            q.append(v)
        q = q[-n:]
    return F[chiq]
for nom, p in J['qism'].items():
    o, n = p['F']; F = np.frombuffer(B, '<u2', n, o).copy(); ch = [0]+[p[k] for k in ('asosiy', 'orta') if p.get(k) and p[k] < n]+[n]
    for a, b in zip(ch, ch[1:]):
        G = F[a:b].reshape(-1, 3); y = tart(G); print(nom, len(G), round(kesh(G), 2), '->', round(kesh(y), 2)); F[a:b] = y.reshape(-1); assert sorted(map(tuple, G)) == sorted(map(tuple, y))
    B[o:o+2*n] = F.astype('<u2').tobytes()
open(D+'/model.bin', 'wb').write(B)
