"""Independent Python twin of math/transformation.js (CXN-2), written separately with exact fractions.

It steps the program quarter by quarter with explicit state for every initiative: its mode (full, rescoped, restored or
stopped), its booked and realized run-rate at the end of the last quarter, and how far its ramp has run. Quarters 1 and 2
run with all six at full scope. At the first checkpoint the walk branches over every combination of the six first
decisions (729) and steps quarters 3 and 4 for all six. At the second checkpoint each initiative's allowed second decisions
are stepped through quarters 5 to 8 (memoized by the initiative, its state after quarter 4 and the decision, since the
initiatives share nothing but the yearly one-off totals), and the product of those choices gives every plan. The plan
index is the base-7 number documented in math/transformation.js, rebuilt here from the two decisions.

Prints JSON: the plan count, the plans within both yearly limits, every plan's value, booked-view value, first broken
year and score (null over a limit) in index order, the stop-everything value, the best plan and its value, the number of
ties, the smallest non-zero gap between a yearly one-off total and its limit, how many totals sit exactly on a limit, and
each initiative's quarter rows on each path (planned, booked, realized, one-off cost) for the page's reports.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "transformation.json")))
Q = lambda x: F(str(x))
MULT, KEEP = Q(D["multiple"]), Q(D["keep"])
RS_SAVE, RS_COST, RS_CUT = Q(D["rescope"]["saving"]), Q(D["rescope"]["cost"]), Q(D["rescope"]["leakCut"])
FEE, LAG = Q(D["restore"]["fee"]), int(D["restore"]["lag"])
LIM = [Q(x) for x in D["limits"]]
INIT = D["initiatives"]
N = len(INIT)

# Path digits: index of the (first, second) pair. First: 'S', 'C', 'R'. Second after C: 'C', 'R', 'S'; after R: 'K'eep, 'U' restore, 'S'.
PATH = {("S", None): 0, ("C", "C"): 1, ("C", "R"): 2, ("C", "S"): 3, ("R", "K"): 4, ("R", "U"): 5, ("R", "S"): 6}
SECOND = {"C": ["C", "R", "S"], "R": ["K", "U", "S"]}


def start(x):
    return {"mode": "full", "booked": F(0), "realized": F(0), "pos": 0, "plan": Q(x["plan"]), "rate": Q(x["realization"])}


def step(x, st, q):
    """Advance one initiative one quarter (q is 1..8). Returns the new state and the quarter's row."""
    st = dict(st)
    if st["mode"] == "stopped":
        return st, (F(0), st["booked"], st["realized"], F(0))
    st["pos"] += 1                                   # the ramp moves one quarter
    share = Q(x["ramp"][st["pos"] - 1]) if st["pos"] >= 1 else F(0)
    planned = st["plan"] * share
    st["booked"] = planned * Q(x["delivery"])
    st["realized"] = st["booked"] * st["rate"]
    cost = Q(x["cost"][q - 1]) * (RS_COST if st["mode"] == "rescoped" else 1)
    if st.get("fee_due"):
        cost += FEE
        st["fee_due"] = False
    return st, (planned, st["booked"], st["realized"], cost)


def decide(x, st, d):
    st = dict(st)
    if d == "S":
        st["mode"] = "stopped"
        st["booked"] *= KEEP                         # half of the run-rate holds; the rest slips back
        st["realized"] *= KEEP
    elif d == "R":
        r = Q(x["realization"])
        st.update(mode="rescoped", plan=Q(x["plan"]) * RS_SAVE, rate=r + RS_CUT * (1 - r))
    elif d == "U":
        st.update(mode="restored", plan=Q(x["plan"]), rate=Q(x["realization"]), fee_due=True)
        st["pos"] -= LAG                             # the ramp picks up one quarter behind
    return st                                       # 'C' and 'K' change nothing


def run(x, st, quarters):
    cost, rows = F(0), []
    for q in quarters:
        st, row = step(x, st, q)
        cost += row[3]
        rows.append(row)
    return st, cost, rows


def main():
    # Quarters 1-2, all six at full scope.
    s2, c2 = [], []
    for x in INIT:
        st, c, _ = run(x, start(x), [1, 2])
        s2.append(st)
        c2.append(c)
    # Each initiative's rows on each of the seven paths (for the reports), stepped through all eight quarters.
    rows = []
    for i, x in enumerate(INIT):
        per = {}
        for (a, b), k in PATH.items():
            st, _, r12 = run(x, start(x), [1, 2])
            st = decide(x, st, a)
            st, _, r34 = run(x, st, [3, 4])
            if b is not None:
                st = decide(x, st, b)
            st, _, r58 = run(x, st, [5, 6, 7, 8])
            per[k] = [[float(v) for v in row] for row in r12 + r34 + r58]
        rows.append([per[k] for k in range(7)])
    # Memo: (initiative, first decision, second decision) -> (booked at q8, realized at q8, year-2 cost).
    memo = {}
    first_sets = list(product("SCR", repeat=N))
    entries = {}                                     # plan index -> (booked, realized, y1, y2) as Fractions
    for firsts in first_sets:
        st4, y1 = [], F(0)
        for i, x in enumerate(INIT):                 # quarters 3-4 for all six
            st = decide(x, s2[i], firsts[i])
            st, c, _ = run(x, st, [3, 4])
            st4.append(st)
            y1 += c2[i] + c
        options = []
        for i, x in enumerate(INIT):
            a = firsts[i]
            opts = []
            for b in (SECOND[a] if a != "S" else [None]):
                key = (i, a, b)
                if key not in memo:
                    st = decide(x, st4[i], b) if b is not None else st4[i]
                    st, c, _ = run(x, st, [5, 6, 7, 8])
                    memo[key] = (st["booked"], st["realized"], c)
                opts.append((PATH[(a, b)], memo[key]))
            options.append(opts)
        for combo in product(*options):
            idx, bo, re, y2 = 0, F(0), F(0), F(0)
            for path, (b8, r8, c) in combo:
                idx = idx * 7 + path
                bo += b8
                re += r8
                y2 += c
            entries[idx] = (bo, re, y1, y2)
    n = 7 ** N
    assert len(entries) == n, (len(entries), n)
    values, bvalues, broken = [None] * n, [None] * n, [0] * n
    min_gap, at_limit = None, 0
    for i in range(n):
        bo, re, y1, y2 = entries[i]
        values[i] = MULT * re - y1 - y2
        bvalues[i] = MULT * bo - y1 - y2
        broken[i] = 1 if y1 > LIM[0] else (2 if y2 > LIM[1] else 0)
        for tot, lim in ((y1, LIM[0]), (y2, LIM[1])):
            g = abs(tot - lim)
            if g == 0:
                at_limit += 1
            elif min_gap is None or g < min_gap:
                min_gap = g
    v0 = values[0]
    ok = [i for i in range(n) if not broken[i]]
    vb = max(values[i] for i in ok)
    best = [i for i in ok if values[i] == vb]
    print(json.dumps({
        "n": n, "nOk": len(ok), "v0": float(v0), "vb": float(vb), "best": best[0], "ties": len(best),
        "minGap": float(min_gap), "atLimit": at_limit,
        "values": [float(v) for v in values], "bvalues": [float(v) for v in bvalues], "broke": broken,
        "scores": [None if broken[i] else float(100 * (values[i] - v0) / (vb - v0)) for i in range(n)],
        "rows": rows,
    }, separators=(",", ":")))


if __name__ == "__main__":
    main()
