"""trn1 numbers, written separately from trn1.js. Running balances from itertools.accumulate on exact integers."""
from itertools import accumulate


def values():
    opening, floor, lever = 6000000, 2000000, 200000
    rec = [3.8, 3.6, 3.9, 3.5, 3.7, 3.6, 3.8, 4.0, 3.9, 4.1, 4.0, 4.2, 4.1]
    dis = [3.9, 4.6, 3.8, 4.7, 3.9, 5.6, 3.9, 4.6, 3.8, 4.5, 3.8, 4.4, 5.2]
    rec = [round(x * 10) * 100000 for x in rec]          # tenths of a million, as whole dollars
    dis = [round(x * 10) * 100000 for x in dis]
    net = [r - d for r, d in zip(rec, dis)]
    bal = list(accumulate(net, initial=opening))[1:]
    bal2 = [b + lever * (i + 1) for i, b in enumerate(bal)]
    low = min(bal)
    below = [i + 1 for i, b in enumerate(bal) if b < floor]
    low2 = min(bal2)
    return {
        'opening': opening, 'floor': floor, 'lever': lever,
        'totRec': sum(rec), 'totDis': sum(dis), 'netBurn': -sum(net),
        'closing': bal[-1], 'low': low, 'deficit': -low, 'lowWeek': bal.index(low) + 1,
        'firstBreach': below[0] if below else 0, 'weeksBelow': len(below),
        'shortfall': floor - low, 'leverTotal': lever * len(rec),
        'low2': low2, 'low2Week': bal2.index(low2) + 1, 'headroom2': low2 - floor,
    }
