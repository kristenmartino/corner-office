"""CX-4 numbers, written separately from cx4.js. Exact fractions; amounts kept in tenths of a million, then scaled."""
from fractions import Fraction as F
from itertools import accumulate

M = 1000000
T = M // 10          # one tenth of a million


def values():
    v = {}
    # Treasury's forecast in tenths of a million: receipts and disbursements, week by week
    rec = [242, 236, 244, 238, 235, 247, 246, 240, 237, 245, 241, 250, 243]
    dis = [246, 249, 238, 243, 234, 266, 239, 245, 236, 250, 239, 244, 260]
    opening, floor = 180, 100
    debt, rate = 4400, F(8, 100)
    interest = debt * rate / 4                    # a quarter of a year's interest, in tenths
    int_week = 11
    weeks = range(1, 14)
    v.update(opening=opening * T, floor=floor * T, debt=debt * T, rate=rate, intWeek=int_week, interest=interest * T)
    for w in weeks:
        v['r%d' % w] = rec[w - 1] * T
        v['d%d' % w] = dis[w - 1] * T
    v['totRec'] = sum(rec) * T
    v['totDis'] = sum(dis) * T
    v['netFlow'] = (sum(dis) - sum(rec)) * T
    net = [r - d for r, d in zip(rec, dis)]
    treasury = [opening + x for x in accumulate(net)]
    interest_out = [interest if w == int_week else 0 for w in weeks]
    corrected = [opening + x for x in accumulate(n - i for n, i in zip(net, interest_out))]
    for w in weeks:
        v['t%d' % w] = treasury[w - 1] * T
        v['c%d' % w] = corrected[w - 1] * T

    def lowest(series):
        low = min(series)
        return low, series.index(low) + 1    # first week the lowest balance is reached

    v['tLow'], v['tLowWeek'] = lowest(treasury)[0] * T, lowest(treasury)[1]
    v['cLow'], v['cLowWeek'] = lowest(corrected)[0] * T, lowest(corrected)[1]
    below = [w for w in weeks if corrected[w - 1] < floor]
    v['firstBreach'] = below[0] if below else 0
    v['weeksBelow'] = len(below)
    v['cShort'] = floor * T - v['cLow']

    # Levers, in tenths: capital spending paused from week 2, overdue receivables collected evenly in weeks 3 to 6
    capex_wk, overdue, dso, supplier = 3, 40, 40, 30
    capex_weeks = [w for w in weeks if w >= 2]
    overdue_weeks = [3, 4, 5, 6]
    lever = [(capex_wk if w in capex_weeks else 0) + (F(overdue, len(overdue_weeks)) if w in overdue_weeks else 0) for w in weeks]
    v.update(capexWk=capex_wk * T, capexFrom=capex_weeks[0], capexWeeks=len(capex_weeks), capexTot=capex_wk * len(capex_weeks) * T,
             overdue=overdue * T, overdueWk=F(overdue, len(overdue_weeks)) * T, dso=dso * T, supplier=supplier * T)
    listed = {'capital spending pause': capex_wk * len(capex_weeks), 'overdue receivables': overdue, 'days sales outstanding cut': dso,
              'supplier terms': supplier}
    v['leverStated'] = sum(listed.values()) * T
    v['leverNoDup'] = (sum(listed.values()) - listed['days sales outstanding cut']) * T     # the same receivables, counted once
    v['leverBase'] = (listed['capital spending pause'] + listed['overdue receivables']) * T  # supplier terms at risk, left out
    v['cumLever'] = sum(lever) * T
    with_levers = [c + x for c, x in zip(corrected, accumulate(lever))]
    for w in weeks:
        v['l%d' % w] = with_levers[w - 1] * T
    v['lLow'], v['lLowWeek'] = lowest(with_levers)[0] * T, lowest(with_levers)[1]
    v['lHead'] = v['lLow'] - floor * T

    # Forbearance fee on commitments, paid in week 3
    commit, fee_rate, fee_week = 5000, F(1, 200), 3
    fee = commit * fee_rate
    with_fee = [x - (fee if w >= fee_week else 0) for w, x in zip(weeks, with_levers)]
    v.update(commit=commit * T, feeRate=fee_rate, fee=fee * T, feeWeek=fee_week, forbDays=60, planDay=100)
    v['undrawn'] = (commit - debt) * T
    days = list(range(1, 13 * 7 + 1))                      # day numbers in the quarter
    sign = days[fee_week * 7 - 1]
    end = sign + 60
    v.update(signDay=sign, forbEnd=end, forbEndWeek=-(-end // 7), testDay=days[-1], gapTest=days[-1] - end, gapPlan=100 - end, advFee=2 * T)
    v['fLow'], v['fLowWeek'] = lowest(with_fee)[0] * T, lowest(with_fee)[1]
    v['fShort'] = floor * T - v['fLow']

    # Leverage covenant at quarter end, on the corrected forecast with the base levers
    units = {'growth': 280, 'core': 950, 'legacy': -80}
    ebitda = sum(units.values())
    max_lev = F(7, 2)
    net_debt = debt - with_levers[-1]
    v.update(eGrowth=units['growth'] * T, eCore=units['core'] * T, eLegacy=units['legacy'] * T, eLegacyLoss=-units['legacy'] * T,
             ebitda=ebitda * T, maxLev=max_lev, netDebt=net_debt * T)
    v['lev'] = F(net_debt) / ebitda
    v['levFee'] = F(debt - with_fee[-1]) / ebitda          # fee paid at signing
    v['netDebt0'] = (debt - opening) * T          # the last test: opening cash is the quarter-end cash
    v['lev0'] = F(debt - opening, ebitda)
    v['maxNetDebt'] = max_lev * ebitda * T
    v['excess'] = (net_debt - max_lev * ebitda) * T
    v['ebitdaNeed'] = F(net_debt) / max_lev * T
    bid = 250
    pf_ebitda = units['growth'] + units['core']              # the group without the legacy unit
    v.update(legacyBid=bid * T, pfNetDebt=(net_debt - bid) * T, pfEbitda=pf_ebitda * T)
    v['pfLev'] = F(net_debt - bid) / pf_ebitda
    v.update(lenders=9, top3=F(58, 100), payCap=250000)
    return v
