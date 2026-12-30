"""Raqamli haykaltaroshlik: silliq qo'shiladigan shakllardan bitta yaxlit tana yasaydi (z bo'yicha simmetrik)."""
import numpy as np
class Haykal:
    def __init__(s, lo, hi, h):
        s.lo, s.h = np.array(lo, np.float32), h; s.n = [int(np.ceil((hi[i]-lo[i])/h))+1 for i in range(3)]
        s.ax = [s.lo[i]+h*np.arange(s.n[i], dtype=np.float32) for i in range(3)]; s.f = np.full(s.n, .3, np.float32)
    def _d(s, a, b, ra, rb, sz, chet, sx=1):
        a, b = np.array(a, np.float32), np.array(b, np.float32); r = max(ra, rb); lo = np.minimum(a, b)-r-chet; hi = np.maximum(a, b)+r+chet
        ix = tuple(slice(max(0, int((lo[i]-s.lo[i])/s.h)), max(0, min(s.n[i], int((hi[i]-s.lo[i])/s.h)+2))) for i in range(3))
        X, Y, Z = np.meshgrid(*[s.ax[i][ix[i]] for i in range(3)], indexing='ij', sparse=True); d = b-a; L = float(d@d) or 1e-9
        t = np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/L, 0, 1); zz = (Z-a[2]-t*d[2])*sz
        return ix, np.sqrt(((X-a[0]-t*d[0])*sx)**2+(Y-a[1]-t*d[1])**2+zz**2)-(ra+(rb-ra)*t)
    def q(s, a, b, ra, rb=None, k=.05, sz=1, sx=1):                       # qo'shish
        rb = ra if rb is None else rb; ix, d = s._d(a, b, ra, rb, sz, k+.04, sx); f = s.f[ix]; h = np.maximum(k-np.abs(f-d), 0)/max(k, 1e-6); s.f[ix] = np.minimum(f, d)-h*h*k/4
    def ayir(s, a, b, ra, rb=None, k=.01, sz=1):                          # o'yish
        rb = ra if rb is None else rb; ix, d = s._d(a, b, ra, rb, sz, k+.03); f = s.f[ix]; d = -d; h = np.maximum(k-np.abs(f-d), 0)/k; s.f[ix] = np.maximum(f, d)+h*h*k/4
    def tekis(s, y): s.f = np.maximum(s.f, y-s.ax[1][None, :, None])       # pastini tekis kesish
    def tur(s):
        f = np.concatenate([s.f[:, :, :0:-1], s.f], 2) if abs(s.lo[2]) < 1e-6 else s.f; lz = s.lo[2]-(s.h*(s.n[2]-1) if abs(s.lo[2]) < 1e-6 else 0); f = np.pad(f, 1, constant_values=.3); lo = np.array([s.lo[0], s.lo[1], lz])-s.h
        I = f < 0; c = np.zeros([k-1 for k in f.shape], np.int8); P = np.zeros((*c.shape, 3), np.float32); W = np.zeros(c.shape, np.float32)
        for ax in range(3):
            o = [i for i in range(3) if i != ax]
            for u in (0, 1):
                for v in (0, 1):
                    sl = [slice(None)]*3; sl[o[0]] = slice(u, f.shape[o[0]]-1+u); sl[o[1]] = slice(v, f.shape[o[1]]-1+v); A = sl[:]; B = sl[:]; A[ax] = slice(0, -1); B[ax] = slice(1, None); a, b = f[tuple(A)], f[tuple(B)]
                    m = (a < 0) != (b < 0); t = np.where(m, a/np.where(m, a-b, 1), 0); W += m; P[..., ax] += t; P[..., o[0]] += m*u; P[..., o[1]] += m*v
        m = W > 0; idx = np.full(c.shape, -1, np.int64); idx[m] = np.arange(m.sum()); V = np.argwhere(m)+P[m]/W[m][:, None]; F = []
        for ax in range(3):
            o = [(ax+1) % 3, (ax+2) % 3]; A = [slice(1, -1)]*3; B = [slice(1, -1)]*3; A[ax] = slice(0, -1); B[ax] = slice(1, None); a, b = I[tuple(A)], I[tuple(B)]; e = np.argwhere(a != b); y = a[a != b]; off = np.ones(3, int); off[ax] = 0; e = e+off
            def g(p, q): k = e.copy(); k[:, o[0]] -= p; k[:, o[1]] -= q; return idx[k[:, 0], k[:, 1], k[:, 2]]
            q = np.stack([g(1, 1), g(0, 1), g(0, 0), g(1, 0)], 1); q[~y] = q[~y][:, ::-1]; F.append(q)
        return V*s.h+lo, np.concatenate(F)
def shovqin(p, sc, seed=0):                                                 # 3 o'lchamli silliq shovqin, -1..1
    p = np.asarray(p, np.float64)*sc+seed*17.3; i = np.floor(p).astype(np.int64); f = p-i; f = f*f*(3-2*f); r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                h = (i[..., 0]+a)*374761393+(i[..., 1]+b)*668265263+(i[..., 2]+c)*2147483647+seed*1013; h = (h ^ (h >> 13))*1274126177; h = ((h ^ (h >> 16)) & 0xffff)/32767.5-1; r = r+h*(f[..., 0] if a else 1-f[..., 0])*(f[..., 1] if b else 1-f[..., 1])*(f[..., 2] if c else 1-f[..., 2])
    return r
def fbm(p, sc, n=4, seed=0): return sum(shovqin(p, sc*2**i, seed+i)/2**i for i in range(n))/1.9
