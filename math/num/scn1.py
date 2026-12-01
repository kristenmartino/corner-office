"""scn1 numbers, written separately from scn1.js. A small decision tree walked branch by branch, exact fractions."""
from fractions import Fraction as F


def values():
    v = {}
    v.update(pStrong=F(1, 2), buildCost=100000000, valStrong=180000000, valWeak=40000000,
             pilotCost=8000000, valStrongLate=165000000)
    cases = [(v['pStrong'], 'strong'), (1 - v['pStrong'], 'weak')]
    commit = {'strong': v['valStrong'] - v['buildCost'], 'weak': v['valWeak'] - v['buildCost']}
    # staged: the pilot is always paid; the plant is built only in the strong case, when building beats walking away
    staged = {}
    for _, c in cases:
        build_payoff = (v['valStrongLate'] if c == 'strong' else v['valWeak']) - v['buildCost']
        staged[c] = max(build_payoff, 0) - v['pilotCost'] if c == 'strong' else -v['pilotCost']
    v['evCommit'] = sum(p * commit[c] for p, c in cases)
    v['evStaged'] = sum(p * staged[c] for p, c in cases)
    v['stageGain'] = v['evStaged'] - v['evCommit']
    v['lossWeakCommit'] = -commit['weak']
    v['lossWeakStaged'] = -staged['weak']
    v['lossAvoided'] = v['lossWeakCommit'] - v['lossWeakStaged']
    v['pilotBreak'] = v['pilotCost'] + v['stageGain']
    return v
