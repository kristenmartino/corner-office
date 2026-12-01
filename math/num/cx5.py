"""CX-5 numbers, written separately from cx5.js. Exact fractions; initiatives as rows, totals by summing columns."""
from fractions import Fraction as F

M = 1000000


def values():
    v = {}
    # name: (planned, booked, realized) in tenths of a million, as the draft board page shows them
    rows = {
        'Proc': (240, 210, 170),
        'Log': (100, 80, 60),
        'Plant': (120, 120, 135),
        'Price': (90, 60, 50),
        'Shared': (80, 45, 35),
        'Portal': (80, 10, 0),
    }
    tenth = F(M, 10)
    for name, (p, b, r) in rows.items():
        v['p' + name], v['b' + name], v['r' + name] = p * tenth, b * tenth, r * tenth
    cols = list(zip(*rows.values()))
    v['dP'], v['dB'], v['dR'] = (sum(c) * tenth for c in cols)
    freight = (30, 30, 24)                       # counted in Procurement and again in Logistics network
    v['fP'], v['fB'], v['fR'] = (x * tenth for x in freight)

    # The plant, from its own cost lines
    fixed, var_rate, base_units, act_units, act_cost = 40 * M, 55, 800000, 880000, F(789, 10) * M
    base_cost = fixed + var_rate * base_units
    v.update(fixed=fixed, varRate=var_rate, baseUnits=base_units, actUnits=act_units, actCost=act_cost, baseCost=base_cost)
    v['unitBase'] = F(base_cost, base_units)
    v['unitAct'] = act_cost / act_units
    v['perUnitSave'] = base_cost * F(act_units, base_units) - act_cost        # last year's unit cost applied to this year's volume
    v['flexBase'] = fixed + var_rate * act_units
    v['flexSave'] = v['flexBase'] - act_cost
    v['staticSave'] = base_cost - act_cost
    v['volPct'] = F(act_units - base_units, base_units)
    v['plantOver'] = fixed * v['volPct']                                       # fixed cost spread over the extra volume

    # Corrected walk: freight once, plant on the flexed baseline
    corrected = {}
    for name, (p, b, r) in rows.items():
        corrected[name] = [p * tenth, b * tenth, r * tenth]
    corrected['Log'] = [x - f * tenth for x, f in zip(corrected['Log'], freight)]
    corrected['Plant'][2] = v['flexSave']
    P, B, R = (sum(row[i] for row in corrected.values()) for i in range(3))
    v.update(P=P, B=B, R=R)
    v['bookedOfPlan'], v['realOfBooked'], v['realOfPlan'] = B / P, R / B, R / P
    v['delivery'], v['leak'] = P - B, B - R
    v['leakPct'] = (B - R) / B
    v['overstated'] = v['dR'] - R

    # Ambition and the pipeline it needs on Larkfield's own year-one conversion
    target, l1_hist, pipe = 150 * M, 100 * M, 180 * M
    keep = R / l1_hist
    v.update(target=target, l1Hist=l1_hist, pipe=pipe, keep=keep)
    v['gap'] = target - R
    v['l1Need'] = (target - R) * l1_hist / R
    v['pipeYield'] = pipe * R / l1_hist
    v['l1Short'] = v['l1Need'] - pipe
    v['endR'] = R + v['pipeYield']
    v['endPct'] = v['endR'] / target
    v['draftKeep'] = v['dR'] / l1_hist
    v['draftNeed'] = (target - v['dR']) * l1_hist / v['dR']
    v['draftShort'] = v['draftNeed'] - pipe

    # The checkpoint
    v.update(adoptAct=F(8, 100), adoptPlan=F(40, 100), portalRR=F(35, 10) * M, yearsLeft=2, portalOdds=F(1, 5), portalSpend=5 * M, portalSunk=4 * M, priceQ1=3 * M)
    v['portalLeft'] = sum(v['portalRR'] for _ in range(v['yearsLeft']))
    v['portalExp'] = v['portalLeft'] * v['portalOdds']
    sites = {'A': F(25, 10) * M, 'B': F(25, 10) * M, 'C': 3 * M}
    v.update(siteA=sites['A'], siteB=sites['B'], siteC=sites['C'])
    v['sharedNew'] = sites['A'] + sites['B']
    v['planAfter'] = P - sites['C'] - (v['pPortal'] - v['bPortal'])
    return v
