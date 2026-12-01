"""CXL-2 numbers, written separately from cl2.js (exact fractions)."""
from fractions import Fraction as F


def values():
    shares = 80_000_000
    price = 64
    fund = {'shares': 3_600_000, 'cost_per_share': 52}
    # Three years: buy at the start price, collect the dividends, value at today's price.
    start, divs = 60, F(80, 100)
    tsr = (price + divs - start) / start
    peers = F(31, 100)
    legacy = {'ebitda': 44_000_000, 'corporate_costs_left_behind': 9_000_000, 'capex_a_year': 45_000_000, 'return': F(5, 100)}
    multiple = 8                                              # the letter's sale multiple, applied to both lines
    cost_of_capital = F(9, 100)
    sale = legacy['ebitda'] * multiple
    left = legacy['corporate_costs_left_behind'] * multiple
    return {
        'sharesOut': shares, 'price': price, 'marketCap': shares * price,
        'stakeShares': fund['shares'], 'stakePct': F(fund['shares'], shares), 'stakeValue': fund['shares'] * price,
        'costBasis': fund['cost_per_share'], 'stakeGain': F(price, fund['cost_per_share']) - 1,
        'startPrice': start, 'dividends3': divs, 'tsr': tsr, 'peerTsr': peers, 'tsrGap': peers - tsr,
        'legacyEbitda': legacy['ebitda'], 'saleMultiple': multiple, 'saleValue': sale, 'salePerShare': F(sale, shares),
        'stranded': legacy['corporate_costs_left_behind'], 'strandedValue': left, 'strandedPerShare': F(left, shares),
        'netPerShare': F(sale - left, shares),
        'legacyCapex': legacy['capex_a_year'], 'legacyReturn': legacy['return'], 'wacc': cost_of_capital,
        'capexShortfall': (cost_of_capital - legacy['return']) * legacy['capex_a_year'],
        'holdersSpoken': F(22, 100), 'nominationWeeks': 6, 'investorDayDays': 90, 'meetWeeks': 2,
    }
