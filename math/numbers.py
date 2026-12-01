"""Independent Python twin of math/numbers.js: the numbers the decks print. Prints a flat JSON map.

Phase 1 decks carry no computed numbers, so values() is empty. Add each group's values here, written separately from
the JS (exact fractions where it helps), keyed "group.key".
"""
import json


def values():
    # Phase 4c: one file per group, math/num/<group>.py, each with values() -> {key: number} (exact fractions allowed).
    import importlib.util
    import os
    v = {}
    d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'num')
    if os.path.isdir(d):
        for f in sorted(os.listdir(d)):
            if f.endswith('.py'):
                spec = importlib.util.spec_from_file_location('num_' + f[:-3], os.path.join(d, f))
                m = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(m)
                for k, x in m.values().items():
                    v[f[:-3] + '.' + k] = x
    return {k: float(x) for k, x in v.items()}


def fmt(v, f):
    """Same formats as the JS fill: $, $k, $m, %n, xn, n."""
    if f == "$":
        return "${:,}".format(int(round(v)))
    if f == "$m":
        return "${:.1f}M".format(v / 1e6)
    if f == "$k":
        return "${:,}K".format(int(round(v / 1000)))
    if f.startswith("%"):
        return ("{:.%df}" % int(f[1:])).format(v * 100) + "%"
    if f.startswith("x"):
        return ("{:.%df}" % int(f[1:])).format(v) + "x"
    return ("{:,.%df}" % int(f)).format(v)


if __name__ == "__main__":
    import sys
    vals = values()
    if len(sys.argv) > 1 and sys.argv[1] == "--fmt":
        req = json.loads(sys.stdin.read())
        print(json.dumps({k + "|" + f: fmt(vals[k], f) for k, f in req if k in vals}))
    else:
        print(json.dumps(vals))
