"""CX-2 numbers, written separately from cx2.js. Whole dollars, exact fractions; options valued scenario by scenario."""
from fractions import Fraction as F

M = 10 ** 6
SCEN = ('1', '2', '3')   # 1 fast electrification, 2 steady, 3 gas holds


def values():
    v = {}
    units = {'G': {'rev': 300, 'eb': 36, 'maint': 20, 'share': F(1, 4)},
             'C': {'rev': 900, 'eb': 135, 'maint': 90, 'share': F(1, 2)},
             'L': {'rev': 400, 'eb': 44, 'maint': 40, 'share': F(1, 4)}}
    for u, d in units.items():
        v['rev' + u] = d['rev'] * M
        v['eb' + u] = d['eb'] * M
        v['maint' + u] = d['maint'] * M
        v['sh' + u] = d['share']
    v['eb0'] = sum(d['eb'] for d in units.values()) * M
    v['target'] = 300 * M
    # Year-3 bridge lines as the draft lists them (the growth unit's plan already carries the second line's 30)
    v['growthBase'], v['lineEb'], v['coreChg'], v['legacyChg'], v['autoEb'] = 15 * M, 30 * M, 25 * M, -10 * M, 5 * M
    v['legacyAbs'] = 10 * M
    v['growthPlan'] = v['growthBase'] + v['lineEb']
    draft_lines = [v['growthPlan'], v['coreChg'], v['legacyChg'], v['lineEb'], v['autoEb']]
    v['draftY3'] = v['eb0'] + sum(draft_lines)
    v['fixedY3'] = v['eb0'] + v['growthPlan'] + v['coreChg'] + v['legacyChg'] + v['autoEb']
    v['draftGap'] = v['target'] - v['fixedY3']
    v['baseY3'] = v['eb0'] + v['growthBase'] + v['coreChg'] + v['legacyChg']
    v['lineLateEb'] = 15 * M
    v['recY3'] = v['baseY3'] + v['lineLateEb']
    v['recGapHi'] = v['target'] - v['recY3']
    v['recGapLo'] = v['target'] - v['baseY3']
    v['capex'] = 360 * M
    v['maint'] = v['maintG'] + v['maintC'] + v['maintL']
    v['disc'] = v['capex'] - v['maint']
    for u in 'GCL':
        v['draft' + u] = v['capex'] * units[u]['share']
    v['limit'] = 50 * M
    # Options: (cost, value by scenario)
    v['aCost'], v['bPilot'], v['cCost'], v['dCost'], v['dImpl'] = 120 * M, 25 * M, 60 * M, 40 * M, 15 * M
    v['dFull'] = v['dCost'] + v['dImpl']
    val = {'a': (260, 150, 40), 'bLate': (235, 140, 60), 'c': (110, 105, 100), 'd': (45, 70, 85)}
    for i, s in enumerate(SCEN):
        a, bl, c, d = (val[k][i] * M for k in ('a', 'bLate', 'c', 'd'))
        v['aV' + s], v['bLate' + s], v['cV' + s], v['dV' + s] = a, bl, c, d
        v['aNet' + s] = a - v['aCost']
        build = bl > v['aCost']   # in year 2 the pilot is spent; build only if the line is worth its cost
        v['bNet' + s] = (bl - v['aCost'] if build else 0) - v['bPilot']
        v['cNet' + s] = c - v['cCost']
        v['dNetDraft' + s] = d - v['dCost']
        v['dNet' + s] = d - v['dFull']
    for k in [k for k in v if k[-1] in SCEN and k[:-1].endswith('Net')]:
        v[k + 'Abs'] = abs(v[k])
    v['aLoss3'] = -v['aNet3']
    v['bLoss'] = v['bPilot']
    v['dLoss1'] = -v['dNet1']
    # Recommended plan, built unit by unit
    v['committed'] = v['bPilot'] + v['cCost']
    v['held'] = v['aCost']
    v['reserve'] = v['disc'] - v['committed'] - v['held']
    v['recG'] = v['maintG'] + v['bPilot'] + v['aCost']
    v['recC'] = v['maintC'] + v['cCost']
    v['recL'] = v['maintL']
    v['chG'] = v['recG'] - v['draftG']
    v['chCabs'] = v['draftC'] - v['recC']
    v['chLabs'] = v['draftL'] - v['recL']
    v['moved'] = v['chCabs'] + v['chLabs']   # what leaves core and legacy equals what reaches growth and the reserve
    assert v['moved'] == v['chG'] + v['reserve']
    v['movedShare'] = F(v['moved'], v['capex'])
    for u in 'GCL':
        v['recSh' + u] = F(v['rec' + u], v['capex'])
    v['growthRoom'] = v['draftG'] - v['maintG']
    v['growthShort'] = v['aCost'] - v['growthRoom']
    v['dOver'] = v['dFull'] - v['reserve']
    v['sigOrders'], v['sigNow'] = 40 * M, 28 * M
    return v
