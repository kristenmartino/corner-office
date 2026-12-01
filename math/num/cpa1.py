"""cpa1 numbers, written separately from cpa1.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def values():
    v = {}
    # Buyback: per-share value after the purchase, found from the value each remaining share carries
    v.update(firmValue=1000, shares=10, spend=100, priceHi=125, priceLo=80)
    v['ivShare'] = F(v['firmValue'], v['shares'])
    v['dividendShare'] = F(v['spend'], v['shares'])
    v['valDiv'] = v['ivShare'] - v['dividendShare']          # every holder gets the dividend; value falls by it
    for tag, p in (('Hi', v['priceHi']), ('Lo', v['priceLo'])):
        bought = F(v['spend'], p)
        left = v['shares'] - bought
        # remaining holders own the firm less the cash paid out
        val = (v['ivShare'] * v['shares'] - bought * p) / left
        v['bought' + tag], v['left' + tag], v['val' + tag] = bought, left, val
    v['lossHi'] = v['ivShare'] - v['valHi']
    v['gainLo'] = v['valLo'] - v['ivShare']
    # Average and incremental returns; economic profit as NOPAT less a capital charge
    v['wacc'] = F(9, 100)
    v.update(coreIc=400, coreNopat=60, coreAdd=100, coreAddNopat=6, grIc=200, grNopat=16, grAdd=100, grAddNopat=14)
    for u in ('core', 'gr'):
        ic, n, a, an = v[u + 'Ic'], v[u + 'Nopat'], v[u + 'Add'], v[u + 'AddNopat']
        v[u + 'Avg'] = F(n, ic)
        v[u + 'Inc'] = F(an, a)
        v[u + 'After'] = F(n + an, ic + a)
        v[u + 'Ep'] = an - v['wacc'] * a
    v['coreLoss'] = v['wacc'] * v['coreAdd'] - v['coreAddNopat']
    v['coreAvgOnAdd'] = F(v['coreNopat'] * v['coreAdd'], v['coreIc'])
    # Sirower's test
    v.update(synPv=60, premium=90)
    v['dealLoss'] = v['premium'] - v['synPv']
    v['dealNpv'] = -v['dealLoss']
    v['dealSum'] = sum((v['synPv'], v['premium']))
    # Leverage
    v.update(ebitda0=200, netDebt0=400, limit=3, price=250, acqEbitda=40, drop=F(15, 100))
    v['lev0'] = F(v['netDebt0'], v['ebitda0'])
    v['netDebt1'] = v['netDebt0'] + v['price']
    v['ebitda1'] = v['ebitda0'] + v['acqEbitda']
    v['lev1'] = F(v['netDebt1'], v['ebitda1'])
    v['headroom1'] = v['ebitda1'] * (v['limit'] - v['lev1'])
    v['ebitda2'] = v['ebitda1'] - v['ebitda1'] * v['drop']
    v['lev2'] = v['netDebt1'] / v['ebitda2']
    v['cutNeeded'] = v['ebitda2'] * (v['lev2'] - v['limit'])
    v['maxDrop'] = (v['limit'] * v['ebitda1'] - v['netDebt1']) / (v['limit'] * v['ebitda1'])
    v['keep'] = F(85, 100)
    v['levWrong'] = F(v['netDebt1'] * 85, v['ebitda1'] * 100)
    return v
