"""CX-1 numbers, written separately from cx1.js. Exact fractions; unit rows built first, company figures summed from them."""
from fractions import Fraction as F


def values():
    M = 1000000
    units = {  # revenue, operating profit, invested capital, revenue growth
        'G': (300 * M, 48 * M, 250 * M, F(14, 100)),
        'C': (900 * M, 117 * M, 700 * M, F(2, 100)),
        'L': (400 * M, 12 * M, 300 * M, F(-6, 100)),
    }
    corp, tax, wacc = 49 * M, F(1, 4), F(9, 100)
    keep = 1 - tax
    v = {}
    for u, (r, op, k, g) in units.items():
        v['rev' + u], v['op' + u], v['cap' + u], v['grow' + u] = r, op, k, g
        v['mar' + u] = F(op, r)
        v['nop' + u] = op * keep
        v['roic' + u] = F(op, k) * keep
    v['shrinkL'] = -units['L'][3]
    v['epG'] = v['nopG'] - wacc * v['capG']
    v['epC'] = v['nopC'] - wacc * v['capC']
    v['epLossL'] = -(v['nopL'] - wacc * v['capL'])
    v.update(corp=corp, tax=tax, wacc=wacc)
    v['rev'] = sum(x[0] for x in units.values())
    v['opUnits'] = sum(x[1] for x in units.values())
    v['cap'] = sum(x[2] for x in units.values())
    v['opCo'] = v['opUnits'] - corp
    v['revMn'] = F(v['rev'], M)
    v['capMn'] = F(v['cap'], M)
    v['marginStated'] = F(v['opUnits'], v['rev'])
    v['marginTrue'] = F(v['opCo'], v['rev'])
    v['roicStated'] = F(v['opUnits'], v['cap']) * keep
    v['nopCo'] = v['opCo'] * keep
    v['roicCo'] = v['nopCo'] / v['cap']
    v['epLossCo'] = wacc * v['cap'] - v['nopCo']
    v['planL'] = 20 * M
    v['missL'] = v['planL'] - v['opL']
    v['missPct'] = 1 - F(v['opL'], v['planL'])
    # Listening tour: one row per interview, (who chose them, group, said the strategy is right)
    rows = ([('unit heads', 'manager', True)] * 30 + [('unit heads', 'manager', False)] * 6
            + [('CEO office', 'front line', True)] * 3 + [('CEO office', 'front line', False)] * 7
            + [('CEO office', 'customer', True)] * 1 + [('CEO office', 'customer', False)] * 5)
    cnt = lambda f: sum(1 for r in rows if f(r))
    v['mgrs'] = cnt(lambda r: r[1] == 'manager')
    v['mgrsAgree'] = cnt(lambda r: r[1] == 'manager' and r[2])
    v['front'] = cnt(lambda r: r[1] == 'front line')
    v['frontAgree'] = cnt(lambda r: r[1] == 'front line' and r[2])
    v['cust'] = cnt(lambda r: r[1] == 'customer')
    v['custAgree'] = cnt(lambda r: r[1] == 'customer' and r[2])
    v['custLate'] = 5  # customers who raised late deliveries from the core unit
    v['outside'] = cnt(lambda r: r[0] == 'CEO office')
    v['outsideAgree'] = cnt(lambda r: r[0] == 'CEO office' and r[2])
    v['heard'] = len(rows)
    v['heardAgree'] = cnt(lambda r: r[2])
    v['agreeStated'] = F(v['mgrsAgree'], v['mgrs'])
    v['agreeTrue'] = F(v['heardAgree'], v['heard'])
    v['agreeOutside'] = F(v['outsideAgree'], v['outside'])
    v.update(onTime=F(81, 100), onTimePromise=F(95, 100), onTimeFix=F(92, 100), fixCost=1200000, rebrand=6 * M,
             directs=8, directors=9)
    return v
