"""ctf1 numbers, written separately from ctf1.js. Exact fractions; derived values reached another way where possible."""
from fractions import Fraction as F


def _layers(staff, span):
    """List the head count of each management layer, bottom up, until one person is at the top."""
    out, n = [], staff
    while n > 1:
        n = -(-n // span)          # ceiling division
        out.append(n)
    return out


def values():
    v = {}
    # ctf1-2
    v.update(staff=2400, spanOld=5, spanNew=6, mgrCost=165000)
    old, new = _layers(v['staff'], v['spanOld']), _layers(v['staff'], v['spanNew'])
    v['mgrsOld'], v['layersOld'] = sum(old), len(old)
    v['mgrsNew'], v['layersNew'] = sum(new), len(new)
    v['mgrBase'] = v['mgrsOld'] * v['mgrCost']
    v['mgrSaving'] = v['mgrBase'] - v['mgrsNew'] * v['mgrCost']      # cost before less cost after
    v['mgrsCut'] = v['mgrSaving'] // v['mgrCost']
    v['mgrsCutPct'] = F(v['mgrSaving'], v['mgrBase'])
    # ctf1-3: build the run-rate change line by line, then the one-time cost
    v.update(fixedOut=14500000, freightUp=2000000, labourUp=3500000, severance=6000000, moveCost=4500000, dualRun=3000000, years=3)
    v['runRate'] = sum([v['fixedOut'], -v['freightUp'], -v['labourUp']])
    v['oneTime'] = sum([v['severance'], v['moveCost'], v['dualRun']])
    v['payback'] = F(v['oneTime'], v['runRate'])
    v['net3'] = sum([v['runRate']] * v['years']) - v['oneTime']
    # ctf1-4
    v.update(gross=24000000, reinvest=6000000, rehire=3500000, contractors=2000000)
    v['notReinvested'] = v['gross'] - v['reinvest']
    v['creep'] = v['rehire'] + v['contractors']
    v['kept'] = v['notReinvested'] - v['creep']
    v['keptPct'] = F(v['kept'], v['gross'])
    v['keptOfBanked'] = F(v['kept'], v['notReinvested'])
    return v
