"""CXL-1 numbers, written separately from cl1.js (exact fractions)."""
from fractions import Fraction as F


def values():
    revenue = 1600 * 10 ** 6
    margin, peer = F(8, 100), F(115, 1000)
    op_profit, peer_profit = revenue * margin, revenue * peer       # operating profit now and at the peer median margin
    staff, cut = 6200, F(1, 10)
    cost_program = {'run-rate target': 40 * 10 ** 6, 'month-7 milestone': 9 * 10 ** 6, 'realized to date': 12 * 10 ** 6}
    return {
        'monthsIn': 7, 'callWeeks': 3, 'boardWeeks': 6, 'teamDays': 30, 'dirs': 2,
        'revenue': revenue, 'margin': margin, 'peerMargin': peer, 'holderPct': F(65, 1000),
        'target': cost_program['run-rate target'], 'targetMonth': 24,
        'milestone': cost_program['month-7 milestone'], 'saved': cost_program['realized to date'],
        'staff': staff, 'cutPct': cut,
        'gapPts': peer - margin, 'gapDollars': peer_profit - op_profit,
        'ahead': cost_program['realized to date'] - cost_program['month-7 milestone'],
        'cutRoles': staff * cut,
        'revMn': F(revenue, 10 ** 6),
    }
