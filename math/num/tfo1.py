"""tfo1 numbers, written separately from tfo1.js. Exact fractions; the pipeline is walked backward from the target."""
from fractions import Fraction as F


def values():
    v = {}
    drops = {'d12': F(45, 100), 'd23': F(13, 100), 'd34': F(28, 100), 'd45': F(9, 100)}
    v.update(drops)
    keep = F(1)
    for k in ('d12', 'd23', 'd34', 'd45'):
        keep *= 1 - drops[k]
    v['keep'] = keep
    v['lost'] = 1 - keep
    v['multiple'] = 1 / keep
    v['target'] = 60000000
    # walk back from L5 = target, dividing by each stage's keep rate
    v['l5'] = F(v['target'])
    v['l4'] = v['l5'] / (1 - drops['d45'])
    v['l3'] = v['l4'] / (1 - drops['d34'])
    v['l2'] = v['l3'] / (1 - drops['d23'])
    v['l1'] = v['l2'] / (1 - drops['d12'])
    v['shortL1'] = v['target']
    v['shortL5'] = v['shortL1'] * v['l5'] / v['l1']
    return v
