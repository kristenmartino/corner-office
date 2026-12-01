"""pnl1 numbers, written separately from pnl1.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    # pnl1-1: build the reported P&L line by line from the top, then read the decision lines back off it
    v.update(legRev=40000000, legVar=26000000, legAvoid=9000000, legAlloc=7000000)
    lines = [v['legRev'], -v['legVar'], -v['legAvoid'], -v['legAlloc']]
    v['legReported'] = sum(lines)
    v['legLoss'] = -v['legReported']
    v['legSegment'] = v['legReported'] + v['legAlloc']        # add back the cost that stays if the unit closes
    v['legContrib'] = v['legSegment'] + v['legAvoid']
    v['legCmPct'] = F(v['legContrib'], v['legRev'])
    # pnl1-2: revenue at each corner, then the two variances as differences between corners
    v.update(budUnits=50000, budPrice=400, actUnits=46000, actPrice=420)
    v['budRev'] = v['budUnits'] * v['budPrice']
    v['actRev'] = v['actUnits'] * v['actPrice']
    flex = v['actUnits'] * v['budPrice']                      # actual units at the budget price
    v['volVar'] = flex - v['budRev']
    v['priceVar'] = v['actRev'] - flex
    v['totVar'] = v['volVar'] + v['priceVar']
    v['volVarAbs'] = abs(v['volVar'])
    v['totVarAbs'] = abs(v['totVar'])
    v['unitShort'] = v['budUnits'] - v['actUnits']
    # pnl1-4
    v.update(dio=70, dso=55, dpo=40, annRev=900000000, days=365, dsoCut=10)
    v['ccc'] = v['dio'] + v['dso'] - v['dpo']
    v['cccNew'] = v['dio'] + (v['dso'] - v['dsoCut']) - v['dpo']
    v['cashFreed'] = F(v['annRev'] * v['dsoCut'], v['days'])
    return v
