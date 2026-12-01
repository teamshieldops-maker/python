"""Reference solution — RPKI origin validation."""
import ipaddress


def rpki_state(prefix, origin_as, roas):
    net = ipaddress.ip_network(prefix)
    covering = []
    for r in roas:
        roa_net = ipaddress.ip_network(r["prefix"])
        if net.version == roa_net.version and net.subnet_of(roa_net):
            covering.append(r)
    if not covering:
        return "unknown"
    for r in covering:
        if r["asn"] == origin_as and net.prefixlen <= r["maxlen"]:
            return "valid"
    return "invalid"


def find_hijack(announcements, roas):
    for a in announcements:
        if rpki_state(a["prefix"], a["origin"], roas) == "invalid":
            return a
    return None


if __name__ == "__main__":
    import os, sys
    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    import routes
    for a in routes.ANNOUNCEMENTS:
        print(a["prefix"], "origin", a["origin"], "->", rpki_state(a["prefix"], a["origin"], routes.ROAS))
    print("hijack:", find_hijack(routes.ANNOUNCEMENTS, routes.ROAS))
