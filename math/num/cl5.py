"""CXL-5 numbers, written separately from cl5.js (exact fractions; lender holdings listed one by one)."""
from fractions import Fraction as F

M = 1000000


def values():
    commit = 500 * M
    # The syndicate by holding, in percent of commitments: the agent and the next two, the fund that bought two
    # smaller holdings, and the remaining four banks.
    holdings = {'Halverson Bank (agent)': 22, 'second bank': 20, 'third bank': 16, 'distressed fund': 14,
                'bank 5': 8, 'bank 6': 8, 'bank 7': 6, 'bank 8': 6}
    assert sum(holdings.values()) == 100
    top = sorted((h for k, h in holdings.items() if k != 'distressed fund'), reverse=True)[:3]
    v = {'commit': commit, 'agentShare': F(holdings['Halverson Bank (agent)'], 100), 'top3': F(sum(top), 100),
         'fundShare': F(holdings['distressed fund'], 100)}
    v['others'] = F(sum(h for k, h in holdings.items() if k not in ('Halverson Bank (agent)', 'second bank', 'third bank', 'distressed fund')), 100)
    v['feeAskRate'], v['feeRate'] = F(3, 400), F(1, 200)
    v['feeAsk'] = commit * v['feeAskRate']
    v['fee'] = commit * v['feeRate']
    v['feeHalf'] = commit * v['feeRate'] / 2
    v.update(miss1=F(31, 10) * M, miss2=F(26, 10) * M, varLimit=M, forbOffer=60, forbWant=120, planDay=100, testDay=13 * 7, diagWeek=6, signWeek=3)
    calendar = list(range(0, 400))                 # day numbers from today
    v['signDay'] = calendar[7 * 3]
    v['offerEnd'], v['forbEnd'] = v['signDay'] + 60, v['signDay'] + 120
    v['checkDay'] = v['offerEnd']                   # the checkpoint falls where the bank's own offer would have ended
    v['diagDay'] = calendar[7 * 6]
    v.update(netDebt=F(4277, 10) * M, ebitda=115 * M, maxLev=F(7, 2))
    v['lev'] = v['netDebt'] / v['ebitda']
    return v
