"""cmk1 numbers, written separately from cmk1.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(industrySpend=900000000, sensorShare=F(24, 100), plants=3200, linesPerPlant=4, spendPerLine=18000,
             servedShare=F(45, 100), obtainShare=F(1, 10), planRev=40000000)
    v['topDown'] = v['industrySpend'] * v['sensorShare']
    # bottom-up: spend per plant first, then across plants
    per_plant = v['linesPerPlant'] * v['spendPerLine']
    v['bottomUp'] = per_plant * v['plants']
    v['gapPct'] = v['bottomUp'] / v['topDown'] - 1
    # obtainable market straight from the bottom-up figure, the serviceable one from its own share
    v['som'] = v['bottomUp'] * (v['servedShare'] * v['obtainShare'])
    v['sam'] = v['som'] / v['obtainShare']
    v['planShareSam'] = F(v['planRev']) / (v['bottomUp'] * v['servedShare'])
    v['planShareTam'] = F(v['planRev'], v['bottomUp'])
    v['planShareTop'] = F(v['planRev']) / v['topDown']
    v['planOverSom'] = v['planShareSam'] / v['obtainShare']
    return v
