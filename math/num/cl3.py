"""CXL-3 numbers, written separately from cl3.js (exact fractions)."""
from fractions import Fraction as F

M = 10 ** 6


def values():
    unit = {'revenue': 400 * M, 'ebitda': 44 * M, 'ebitda_fall_next_year': 4 * M, 'stand_alone_cost': 6 * M}
    hold_value = 260 * M          # corporate finance's value of keeping the unit
    buyer_multiple = 7            # the informal approach, as a multiple of this year's EBITDA
    approach = buyer_multiple * unit['ebitda']
    return {
        'rev': unit['revenue'], 'ebitda': unit['ebitda'], 'ebDrop': unit['ebitda_fall_next_year'], 'hold': hold_value,
        'multiple': buyer_multiple, 'standAlone': unit['stand_alone_cost'],
        'pool': F(3, 2) * M, 'keyPeople': 15, 'staff': 1100, 'startWeeks': 6, 'sepWeeks': 4,
        'margin': F(unit['ebitda'], unit['revenue']),
        'indic': approach, 'overHold': approach - hold_value,
        'waitLoss': buyer_multiple * unit['ebitda_fall_next_year'],
        # a buyer that must pay the stand-alone costs values them at the same multiple
        'indicNet': buyer_multiple * (unit['ebitda'] - unit['stand_alone_cost']),
    }
