"""vcp1 numbers, written separately from vcp1.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    # vcp1-1: build each baseline from its own logic
    v.update(fixed=50000000, varRate=70, baseUnits=1000000, actUnits=1100000, actCost=121000000)
    v['baseCost'] = v['fixed'] + v['varRate'] * v['baseUnits']
    v['staticGap'] = v['actCost'] - v['baseCost']
    v['unitBase'] = F(v['baseCost'], v['baseUnits'])
    v['unitAct'] = F(v['actCost'], v['actUnits'])
    extra = v['actUnits'] - v['baseUnits']
    v['volPct'] = F(extra, v['baseUnits'])
    # per-unit claim = what last year's total would have become if every cost scaled with volume, less actual
    v['perUnitSave'] = v['baseCost'] * F(v['actUnits'], v['baseUnits']) - v['actCost']
    # flexed baseline = last year's cost plus only the variable cost of the extra units
    v['flexBase'] = v['baseCost'] + v['varRate'] * extra
    v['flexSave'] = v['flexBase'] - v['actCost']
    # vcp1-2 and vcp1-3: walk down from booked, item by item
    v.update(planned=48000000, booked=41000000, lkBack=3000000, lkDisc=2500000, lkReinv=2000000, lkInput=1500000)
    items = [('lkBack', True), ('lkDisc', True), ('lkReinv', True), ('lkInput', False)]
    run, ctrl = v['booked'], 0
    for k, controllable in items:
        run -= v[k]
        if controllable:
            ctrl += v[k]
    v['realized'] = run
    v['leak'] = v['booked'] - run
    v['ctrl'] = ctrl
    v['bookedOfPlan'] = F(v['booked'], v['planned'])
    v['realOfBooked'] = F(v['realized'], v['booked'])
    v['realOfPlan'] = F(v['realized'], v['planned'])
    v['leakPct'] = 1 - v['realOfBooked']
    v['ctrlPct'] = F(ctrl, v['booked'])
    v['planGap'] = v['planned'] - v['booked']
    return v
