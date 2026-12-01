"""CX-3 numbers, written separately from cx3.js. Exact fractions; synergies listed line by line."""
from fractions import Fraction as F

M = 10 ** 6


def values():
    v = {'mktVal': 3000 * M, 'eb': 215 * M, 'netDebt': 250 * M, 'levLimit': 3, 'hpRev': 300 * M,
         'tRev': 160 * M, 'tEb': 32 * M, 'standalone': 400 * M, 'ask': 520 * M, 'pvMult': 5,
         'revHaircut': F(1, 2), 'integ': 35 * M, 'buildYears': 3, 'buildCost': 70 * M, 'buildEng': 40, 'haveEng': 6,
         'royalty': F(6, 100), 'keyEng': 25, 'retain': 5 * M, 'hsrDays': 30}
    # (name, run rate, kind); 'own' is Brightwater's own plan, already in the standalone value
    lines = [('Proc', 8 * M, 'cost'), ('Sales', 5 * M, 'cost'), ('own', 6 * M, 'own'), ('Cross', 12 * M, 'revenue')]
    v['sProc'], v['sSales'], v['ownPlan'], v['sCross'] = (r for _, r, _ in lines)
    pv = {n: v['pvMult'] * r for n, r, _ in lines}
    v['procPv'], v['salesPv'], v['ownPv'], v['crossPv'] = pv['Proc'], pv['Sales'], pv['own'], pv['Cross']
    v['draftRun'] = sum(r for _, r, _ in lines)
    v['draftPv'] = sum(pv.values())
    v['draftWalk'] = v['standalone'] + v['draftPv']
    v['costRun'] = sum(r for _, r, k in lines if k == 'cost')
    v['costPv'] = sum(pv[n] for n, _, k in lines if k == 'cost')
    v['crossCounted'] = sum(pv[n] * v['revHaircut'] for n, _, k in lines if k == 'revenue')
    v['netSyn'] = v['costPv'] + v['crossCounted'] - v['integ']
    v['walk'] = v['standalone'] + v['netSyn']
    v['walkGap'] = v['ownPv'] + (v['crossPv'] - v['crossCounted']) + v['integ']
    assert v['walkGap'] == v['draftWalk'] - v['walk']
    v['valueAtAsk'] = v['walk'] - v['ask']
    v['lossAtAsk'] = v['ask'] - v['walk']
    v['premWalk'] = v['walk'] - v['standalone']
    v['premAsk'] = v['ask'] - v['standalone']
    v['premWalkPct'] = F(v['premWalk'], v['standalone'])
    v['premAskPct'] = F(v['premAsk'], v['standalone'])
    v['svarWalk'] = F(v['premWalk'], v['mktVal'])
    v['svarAsk'] = F(v['premAsk'], v['mktVal'])
    v['sizeWalk'] = F(v['walk'], v['mktVal'])
    v['sizeAsk'] = F(v['ask'], v['mktVal'])
    v['ebPro'] = v['eb'] + v['tEb']
    for k, price in (('Walk', v['walk']), ('Ask', v['ask']), ('Draft', v['draftWalk'])):
        v['lev' + k] = F(v['netDebt'] + price, v['ebPro'])
    v['levMaxPrice'] = v['levLimit'] * v['ebPro'] - v['netDebt']
    v['royaltyYr'] = v['royalty'] * v['hpRev']
    v['y1Run'] = F(v['costRun'], 2)
    return v
