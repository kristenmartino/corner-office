"""Independent Python twin of math/capstone.js (CXN-3), written separately with exact fractions.

Budget plans: it walks a tree of half-year states. The root is the opening state; each of the 11 budget options for
half-year 1 steps two quarters to a child state; each child branches 11 ways for half-year 2, and so on, so every plan's
eight quarters are stepped once along its own path and shared prefixes are stepped once (2 x (11 + 121 + 1,331 + 14,641)
quarter steps). Leaves are numbered in the same base-11 order as the engine's plan index (half-year 1 most significant).

Reporting sequences: for one budget plan it first steps the eight quarters for each of the eight combinations of budget
cuts in half-years 2, 3 and 4 (quarter results depend only on the budget, never on reporting). It then walks the tree of
the 4^8 framing sequences quarter by quarter, carrying confidence, points, an open promise and the cuts decided so far,
and reads each quarter's result from the combination that matches the cuts decided so far. Leaves come out in the
engine's sequence index order (quarter 1 most significant).

Prints JSON: plan count, every plan's no-cut value and score with full reporting points, the even-split value, the best
plan and its value, the number of ties, the smallest gap between a quarter's EBITDA and its plan over every plan (and
over every sweep path), and for each plan given on stdin (a JSON list of four-digit plans) every reporting sequence's
points and cut mask, the value for each cut mask, and the smallest margin met by any promise test.
"""
import json
import os
import sys
from fractions import Fraction as Fr

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "capstone.json")))
X = lambda v: Fr(str(v))
FN = [f["id"] for f in D["functions"]]
NF = len(FN)
PAIRS = [None] + [(i, j) for i in range(NF) for j in range(i + 1, NF)]
BUDGET, CUT = X(D["budget"]), X(D["cutBudget"])
DECAY, C0 = X(D["decay"]), X(D["cap0"])
G0, GR, GP = X(D["growth0"]), X(D["gRevenue"]), X(D["gProduct"])
M0, MO, T0, TP = X(D["margin0"]), X(D["mOps"]), X(D["turnover0"]), X(D["tPeople"])
FIXED, MULT = X(D["fixedCash"]), X(D["multiple"])
FULL, FLOOR = X(D["soft"]["full"]), X(D["soft"]["floor"])
PLAN = [X(v) for v in D["plan"]]
EV = D["events"]
RULES = D["rules"]
START, LINE = D["confidence"]["start"], D["confidence"]["threshold"]
LO, HI = D["confidence"]["min"], D["confidence"]["max"]
MAXPTS = 8 * max(RULES["miss"]["a"][0], RULES["hit"]["a"][0])
iR, iO, iP, iPe = FN.index("revenue"), FN.index("operations"), FN.index("product"), FN.index("people")


def alloc(option, budget):
    """Spend per function this quarter: equal fifths, or two sevenths to each of the pair and one seventh to the rest."""
    pair = PAIRS[option]
    if pair is None:
        return [budget / 5] * NF
    return [budget * (2 if f in pair else 1) / 7 for f in range(NF)]


def step(state, q, option, cut):
    """One quarter. state = (capabilities tuple, revenue run rate). Returns new state and (ebitda, fcf)."""
    caps, rev = state
    budget = CUT if cut else BUDGET
    spend = alloc(option, budget)
    caps = tuple(DECAY * caps[f] + spend[f] for f in range(NF))
    growth = G0 + GR * (caps[iR] - C0) + GP * (caps[iP] - C0)
    rev = rev + rev * growth
    e = EV[q - 1]
    cost_hit = cash_hit = Fr(0)
    if e["fn"] != "all":
        exposure = 1 - caps[FN.index(e["fn"])] / FULL
        if exposure < FLOOR:
            exposure = FLOOR
        hit = X(e["base"]) * exposure
        if e["type"] == "revenue":
            rev = rev - hit
        elif e["type"] == "cost":
            cost_hit = hit
        else:
            cash_hit = hit
    ebitda = rev * (M0 + MO * (caps[iO] - C0)) - (T0 - TP * (caps[iPe] - C0)) - cost_hit
    if e["fn"] == "all":
        exposure = X(e["mid"]) - (ebitda - PLAN[q - 1]) / X(e["width"])
        exposure = min(Fr(1), max(FLOOR, exposure))
        cash_hit = X(e["base"]) * exposure
    fcf = ebitda - budget - FIXED - cash_hit
    return (caps, rev), (ebitda, fcf)


def value(rows):
    return sum(r[1] for r in rows) + MULT * 4 * rows[-1][0]


def all_plans():
    root = (tuple([C0] * NF), X(D["revenue0"]))
    level = [(root, [])]                              # (state, rows so far), in plan-index order
    for h in range(4):
        nxt = []
        for state, rows in level:
            for option in range(11):
                s, r1 = step(state, 2 * h + 1, option, False)
                s, r2 = step(s, 2 * h + 2, option, False)
                nxt.append((s, rows + [r1, r2]))
        level = nxt
    return [rows for _, rows in level]


def sweep(plan):
    """Every framing sequence for one plan: points, cut mask, values by cut mask, smallest promise margin."""
    phys = {}
    for mask in range(8):                             # bit 0: half-year 2 cut, bit 1: half-year 3, bit 2: half-year 4
        cuts = [False, bool(mask & 1), bool(mask & 2), bool(mask & 4)]
        state, rows = (tuple([C0] * NF), X(D["revenue0"])), []
        for q in range(1, 9):
            state, r = step(state, q, plan[(q - 1) // 2], cuts[(q - 1) // 2])
            rows.append(r)
        phys[mask] = rows
    points, masks = [], []
    margin = [None]
    gaps = [None]

    def note(store, v):
        v = abs(v)
        if store[0] is None or v < store[0]:
            store[0] = v

    def walk(q, conf, pts, promise, mask):
        if q > 8:
            points.append(pts)
            masks.append(mask)
            return
        ebitda = phys[mask][q - 1][0]
        diff = ebitda - PLAN[q - 1]
        note(gaps, diff)
        miss = diff < 0
        if promise is not None:
            note(margin, diff - promise)
            if diff < promise:
                conf = min(HI, max(LO, conf + RULES["broken"]))
        table = RULES["miss" if miss else "hit"]
        for f, key in enumerate("abcd"):
            p, dc = table[key]
            c2 = min(HI, max(LO, conf + dc))
            new_promise = (-diff if miss else Fr(0)) if (key == "d" and q < 8) else None
            m2 = mask
            if q in (2, 4, 6) and c2 < LINE:
                m2 |= 1 << (q // 2 - 1)
            walk(q + 1, c2, pts + p, new_promise, m2)

    walk(1, START, 0, None, 0)
    return {"points": points, "masks": masks, "values": [float(value(phys[m])) for m in range(8)],
            "promiseMargin": float(margin[0]) if margin[0] is not None else None, "minGap": float(gaps[0])}


def main():
    want = json.loads(sys.stdin.read() or "[]")
    plans = all_plans()
    vals = [value(rows) for rows in plans]
    v0 = vals[0]
    vb = max(vals)
    best = [i for i, v in enumerate(vals) if v == vb]
    min_gap = min(abs(r[0] - PLAN[k]) for rows in plans for k, r in enumerate(rows))
    out = {
        "n": len(vals), "v0": float(v0), "vb": float(vb), "best": best[0], "ties": len(best), "minGap": float(min_gap),
        "values": [float(v) for v in vals],
        "scores": [float(70 * max(Fr(0), (v - v0) / (vb - v0)) + 30) for v in vals],
        "sweeps": [sweep(p) for p in want],
    }
    print(json.dumps(out, separators=(",", ":")))


if __name__ == "__main__":
    main()
