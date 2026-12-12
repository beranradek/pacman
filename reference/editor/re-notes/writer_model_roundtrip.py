"""Model of PEditor.exe loader (0x467cec) + writer (0x466bd0); compare re-written output with shipped .lvl files."""
import sys, glob, os, re

def load(b):
    g = [[0]*31 for _ in range(16)]
    st = dict(sig=None, name=None, rows=15, cols=30, aggr=None, z=None, b=None)
    lines = b.split(b'\r\n')
    prow = 0; h = 0; nflag = 0
    for ln in lines:
        if not ln: continue
        c = chr(ln[0]); rest = ln[1:]
        nums = lambda: [int(x) for x in rest.split()]
        if c == 's': st['sig'] = nums()[0]
        elif c == 'j': st['name'] = rest[1:].decode('cp1250')[:50]
        elif c == 'r': st['rows'], st['cols'] = nums()[:2]
        elif c == 'p':
            prow += 1
            for i, v in enumerate(nums()[:st['cols']]): g[prow][i+1] = v
        elif c == 'h':
            h += 1
            if h <= 4: r, cc = nums()[:2]; g[r][cc] = h + 2
        elif c == 'n':
            if nflag == 0: nflag = 1
            else: r, cc = nums()[:2]; g[r][cc] = 7
        elif c == 'a': st['aggr'] = nums()[0]
        elif c == 'z': st['z'] = nums()[0]
        elif c == 'b': st['b'] = [1 if v else 0 for v in nums()[:5]]
    return g, st

def write(g, st):
    out = []
    W = out.append
    sig = st['sig']
    W('{signatura: cislo standardniho levelu (u mapy 0) }\r\n')
    W(f's {sig}\r\n')
    W('{jmeno levelu}\r\n'); W(f"j {st['name']}\r\n")
    rows = max([r for r in range(1, 16) if any(g[r][c] > 0 for c in range(1, 31))], default=0)
    cols = max([c for c in range(1, 31) if any(g[r][c] > 0 for r in range(1, 16))], default=0)
    W('{rozmery herniho pole}\r\n'); W(f'r {rows} {cols}\r\n')
    W('{herni plan, 0-prazdne pole; 1-zed; 2-kulicka;}\r\n')
    for r in range(1, rows+1):
        W('p' + ''.join(' %d' % (g[r][c] if g[r][c] <= 2 else 0) for c in range(1, cols+1)) + '\r\n')
    W('{souradnice pro 4 mozne hrace}\r\n')
    for i in range(1, 5):
        s = 'h'
        for r in range(1, rows+1):
            hit = [c for c in range(1, cols+1) if g[r][c] == i+2]
            if hit: s += f' {r} {hit[0]}\r\n'; break
        W(s)
    W('{pocet nepratel a jejich souradnice}\r\n')
    en = [(r, c) for r in range(1, rows+1) for c in range(1, cols+1) if g[r][c] == 7]
    W(f'n {len(en)}\r\n')
    for r, c in en: W(f'n {r} {c}\r\n')
    W('{agresivita nepratel (1-5), nejvyssi agresivita je 5}\r\n')
    a = st['aggr'] if st['aggr'] and 1 <= st['aggr'] <= 5 else 1
    W(f'a {a}\r\n'); W('{typ zdi}\r\n'); W(f"z {st['z']}\r\n")
    W('{vyskyt bonusu: pozirani nepr., zpomaleni, neviditelnost, +zivot, +body}\r\n')
    W('b' + ''.join(' %d' % v for v in st['b']))
    return ''.join(out).encode('cp1250')

if __name__ == '__main__':
    for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.lvl'))):
        b = open(f, 'rb').read()
        g, st = load(b)
        w = write(g, st)
        if w == b: print('IDENTICAL', os.path.basename(f)); continue
        a, c = b.split(b'\r\n'), w.split(b'\r\n')
        diffs = [(i, x, y) for i, (x, y) in enumerate(zip(a, c)) if x != y]
        print('DIFF', os.path.basename(f), 'lines', len(a), len(c), diffs[:3])
