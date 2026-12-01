"""CX-6 numbers, written separately from cx6.js. Exact fractions; net debt rolled forward year by year."""
from fractions import Fraction as F


def values():
    M = 1000000
    years = [  # cash from operations, maintenance capex, growth capex, dividend, EBITDA
        {'cfo': 190 * M, 'mcx': 60 * M, 'gcx': 50 * M, 'div': 40 * M, 'eb': 260 * M},
        {'cfo': 210 * M, 'mcx': 60 * M, 'gcx': 50 * M, 'div': 40 * M, 'eb': 285 * M},
        {'cfo': 230 * M, 'mcx': 60 * M, 'gcx': 50 * M, 'div': 40 * M, 'eb': 310 * M},
    ]
    rev0, rev3, eb0, nd0, acq, acq_eb = 1660 * M, 1870 * M, 240 * M, 410 * M, 300 * M, 30 * M
    limit, stress = 3, F(1, 5)
    v = {'rev0': rev0, 'rev3': rev3, 'eb0': eb0, 'nd0': nd0, 'acq': acq, 'acqEb': acq_eb, 'limit': limit, 'stress': stress}
    for i, y in enumerate(years, 1):
        v['eb%d' % i] = y['eb']
        v['cfo%d' % i] = y['cfo']
        v['fcf%d' % i] = y['cfo'] - y['mcx'] - y['gcx']
    v['mcx'], v['gcx'], v['div'] = years[0]['mcx'], years[0]['gcx'], years[0]['div']
    v['rev0Mn'] = F(rev0, M)
    v['rev3Mn'] = F(rev3, M)
    v['margin0'] = F(eb0, rev0)
    v['margin3'] = F(years[2]['eb'], rev3)
    v['lev0'] = F(nd0, eb0)
    v['acqMult'] = F(acq, acq_eb)
    v['cfo'] = sum(y['cfo'] for y in years)
    v['mcxAll'] = sum(y['mcx'] for y in years)
    v['gcxAll'] = sum(y['gcx'] for y in years)
    v['divAll'] = sum(y['div'] for y in years)
    v['fcf'] = v['cfo'] - v['mcxAll'] - v['gcxAll']

    def roll(fcfs, buys):
        """Year-end net debt: the acquisition is borrowed in year 1; cash after dividend and buyback pays debt down."""
        nd, out = nd0, []
        for i, (f, b) in enumerate(zip(fcfs, buys)):
            if i == 0:
                nd += acq
            nd -= f - years[i]['div'] - b
            out.append(nd)
        return out

    # The draft's version
    draft_buys = [120 * M] * 3
    draft_fcfs = [y['cfo'] - y['gcx'] for y in years]
    v['draftBuy1'] = draft_buys[0]
    v['draftBuyAll'] = sum(draft_buys)
    v['draftFcf'] = sum(draft_fcfs)
    v['draftFcf1'] = draft_fcfs[0]
    v['draftReturn'] = v['divAll'] + v['draftBuyAll']
    v['draftNd1'] = roll(draft_fcfs, draft_buys)[0]
    v['draftPeak'] = F(v['draftNd1'], years[2]['eb'])
    v['halfFix'] = F(v['draftNd1'], years[0]['eb'])
    fcfs = [v['fcf1'], v['fcf2'], v['fcf3']]
    v['buyRoom'] = v['fcf'] - v['divAll']
    v['overBuy'] = v['draftBuyAll'] - v['buyRoom']
    v['nd1Draft'] = roll(fcfs, draft_buys)[0]
    v['lev1Draft'] = F(v['nd1Draft'], years[0]['eb'])
    # Corrected plan: nothing bought back in year 1, then free cash flow after the dividend
    buys = [0] + [fcfs[i] - years[i]['div'] for i in (1, 2)]
    for i, b in enumerate(buys, 1):
        v['buy%d' % i] = b
    v['buyAll'] = sum(buys)
    v['returnAll'] = v['divAll'] + v['buyAll']
    nds = roll(fcfs, buys)
    for i, nd in enumerate(nds, 1):
        v['nd%d' % i] = nd
        v['lev%d' % i] = F(nd, years[i - 1]['eb'])
    v['stressShare'] = 1 - stress
    for i, nd in enumerate(nds, 1):
        v['lev%ds' % i] = F(nd) / (years[i - 1]['eb'] * v['stressShare'])
    v['eb1s'] = years[0]['eb'] * v['stressShare']
    # Largest fall in year-1 EBITDA that keeps net debt within the limit
    v['room'] = 1 - F(nds[0], limit * years[0]['eb'])
    v['cutNeeded'] = nds[0] - limit * v['eb1s']
    v.update(price=64, valLo=58, valMid=70, valHi=82, draftEps=F(51, 10), weeks=8, holders=5, tgtLo=2, tgtHi=F(5, 2))
    return v
