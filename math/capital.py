"""Independent Python twin of math/capital.js (CXN-1), written separately with exact fractions.

It walks a tree of year-end states. A state holds each unit's EBITDA (whole dollars in millions, kept as integers), the
acquired company's EBITDA, the net debt and the cash returned so far (exact Fractions), and the first year the debt limit
broke. From each state it opens the next year once per acquisition choice (interest and tax depend only on that), then
subtracts each unit-level combination's investment and splits any leftover between the two uses. The plan index is the
mixed-radix number documented in math/capital.js, rebuilt here from the choices on the path.

Prints JSON: the plan count, the number of plans within the limit, every plan's value and score (null when the plan breaks
the limit) in index order, the first broken year per plan, the do-nothing value, the best plan and its value, the number of
ties, the smallest non-zero gap between any year-end net debt and its limit, and how many year-ends sit exactly on
the limit (allowed: the limit is "at most"). A gap above the engine's tolerance means the float engine cannot disagree.
"""
import json
import os
from fractions import Fraction as F
from itertools import product

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "..", "data", "capital.json")))
Q = lambda x: F(str(x))
RATE, TAX, LIMIT, MULT, BUYV = Q(D["rate"]), Q(D["tax"]), Q(D["limit"]), Q(D["multiple"]), Q(D["buybackValue"])
PRICE, ACQ_E, INTEG = Q(D["acquisition"]["price"]), Q(D["acquisition"]["ebitda"]), Q(D["acquisition"]["integration"])
COSTS = [[Q(c) for c in u["cost"]] for u in D["units"]]
CHANGES = [[Q(c) for c in u["change"]] for u in D["units"]]
COMBOS = list(product(range(3), repeat=3))           # unit levels in one year (growth, core, legacy)
INVEST = {c: sum(COSTS[u][c[u]] for u in range(3)) for c in COMBOS}
RADIX = [3] * 9 + [2] * 3 + [4]

values, broken = {}, {}
min_gap, at_limit = [None], [0]   # smallest non-zero gap; year-ends exactly at the limit (allowed)


def index_of(levels, uses, acq):
    digits = [x for year in levels for x in year] + list(uses) + [acq]
    i = 0
    for d, r in zip(digits, RADIX):
        i = i * r + d
    return i


def walk(year, unit_e, acq_e, debt, returned, broke, levels, uses, acq):
    """year is 1..3; the state is the position at the start of that year."""
    if year == 4:
        exit_e = sum(unit_e) + acq_e
        values[index_of(levels, uses, acq)] = MULT * exit_e - debt + BUYV * returned
        broken[index_of(levels, uses, acq)] = broke
        return
    for buy in ([False, True] if acq == 0 else [False]):
        opening = debt + (PRICE if buy else 0)
        ebitda = sum(unit_e) + acq_e
        interest = RATE * opening
        tax = TAX * max(F(0), ebitda - interest)
        before = ebitda - interest - tax - (INTEG if buy else 0)   # cash before investment
        cap = LIMIT * ebitda
        for combo in COMBOS:
            cash = before - INVEST[combo]
            next_e = [unit_e[u] + CHANGES[u][combo[u]] for u in range(3)]
            for use in (0, 1):
                back = cash if (cash > 0 and use == 1) else F(0)
                end = opening - (cash - back)
                gap = abs(end - cap)
                if gap == 0:
                    at_limit[0] += 1
                elif min_gap[0] is None or gap < min_gap[0]:
                    min_gap[0] = gap
                b = broke if broke else (year if end > cap else 0)
                walk(year + 1, next_e, ACQ_E if buy else acq_e, end, returned + back, b,
                     levels + [combo], uses + [use], year if buy else acq)


def main():
    walk(1, [Q(u["ebitda"]) for u in D["units"]], F(0), Q(D["debt"]), F(0), 0, [], [], 0)
    n = 1
    for r in RADIX:
        n *= r
    assert len(values) == n, (len(values), n)
    v0 = values[0]
    ok = [i for i in range(n) if not broken[i]]
    vb = max(values[i] for i in ok)
    best = [i for i in ok if values[i] == vb]
    print(json.dumps({
        "n": n, "nOk": len(ok), "v0": float(v0), "vb": float(vb), "best": best[0], "ties": len(best),
        "minGap": float(min_gap[0]), "atLimit": at_limit[0],
        "values": [float(values[i]) for i in range(n)],
        "scores": [None if broken[i] else float(100 * (values[i] - v0) / (vb - v0)) for i in range(n)],
        "broke": [broken[i] for i in range(n)],
    }, separators=(",", ":")))


if __name__ == "__main__":
    main()
