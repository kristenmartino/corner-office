"""CXL-4 numbers, written separately from cl4.js (exact fractions)."""
from fractions import Fraction as F


def values():
    # The core unit's operating profit, plan against actual, three years, oldest first ($).
    years = [(108_000_000, 86_000_000), (112_000_000, 83_000_000), (116_000_000, 79_000_000)]
    misses = [F(p - a, p) for p, a in years]
    plan_sum = sum(p for p, _ in years)
    gap_sum = sum(p - a for p, a in years)
    last_plan, last_actual = years[-1]
    last_gap = last_plan - last_actual
    capex = {'before': 40_000_000, 'after': 30_000_000}
    traced = 9_000_000                                  # Finance: last year's profit gap traced to the capex cut
    revenue, customer = 900_000_000, 162_000_000
    contract = {'base': 520_000, 'bonus_target': F(7, 10), 'months': 12}
    monthly = (contract['base'] + contract['base'] * contract['bonus_target']) / 12
    return {
        'unitRevenue': revenue,
        'plan1': years[0][0], 'plan2': years[1][0], 'plan3': years[2][0],
        'actual1': years[0][1], 'actual2': years[1][1], 'actual3': years[2][1],
        'miss1': misses[0], 'miss2': misses[1], 'miss3': misses[2],
        'planTotal': plan_sum, 'actualTotal': plan_sum - gap_sum, 'gapTotal': gap_sum, 'missTotal': F(gap_sum, plan_sum), 'gap3': last_gap,
        'capexBefore': capex['before'], 'capexAfter': capex['after'], 'capexCut': F(capex['before'] - capex['after'], capex['before']),
        'capexTraced': traced, 'capexShare': F(traced, last_gap), 'otherGap3': last_gap - traced,
        'customerRev': customer, 'customerShare': F(customer, revenue),
        'base': contract['base'], 'bonusTarget': contract['bonus_target'], 'severanceMonths': contract['months'],
        'severance': monthly * contract['months'], 'unvested': 1_200_000,
        'tenureYears': 14, 'renewalMonths': 4, 'vestMonths': 5, 'handoverAfter': 2,
        # Adviser period: to the renewal, then two months of joint handover, paid at base salary only.
        'adviserMonths': 4 + 2, 'adviserPay': F(contract['base'], 12) * (4 + 2),
        'disclosureDays': 4,                            # Form 8-K, Item 5.02: four business days
    }
