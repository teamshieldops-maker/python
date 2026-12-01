"""
🛰 BGP HIJACK / RPKI — ✏️ PRACTICE FILE

BGP trusts whatever an AS announces, so a network can claim someone else's IP
prefix and hijack their traffic (this has taken down crypto exchanges and
rerouted government traffic). RPKI fixes it: prefixes are signed to an origin AS
via ROAs, and routers validate announcements against them.

Implement two functions:
  1. rpki_state(prefix, origin_as, roas) -> "valid" | "invalid" | "unknown"
  2. find_hijack(announcements, roas)     -> the announcement that is RPKI-INVALID

    python grade.py            # runs YOUR validation over the announcements

RPKI rules (RFC 6811, simplified):
  • "valid"   — some ROA covers the prefix (announced prefix is within the ROA's
                prefix) with announced length <= ROA maxLength AND ROA asn == origin.
  • "invalid" — a ROA covers the prefix but none makes it valid (wrong origin or
                too specific).
  • "unknown" — no ROA covers the prefix at all.

Prereqs (Network Quest): BGP Hijacking & RPKI (w23); uses `ipaddress` (Python
Quest "Subnets the Right Way"). Data in routes.py. Stuck? solutions/bgp.py.
"""
import ipaddress


def rpki_state(prefix, origin_as, roas):
    """Return 'valid' / 'invalid' / 'unknown' for one announcement."""
    # TODO: net = ipaddress.ip_network(prefix)
    #       covering = ROAs whose prefix contains net (net.subnet_of(roa net))
    #       if none -> "unknown"
    #       if any covering roa has asn == origin_as and net.prefixlen <= maxlen -> "valid"
    #       else -> "invalid"
    raise NotImplementedError("rpki_state")


def find_hijack(announcements, roas):
    """Return the announcement dict whose rpki_state is 'invalid' (the hijack)."""
    # TODO: scan announcements; return the first whose rpki_state(...) == "invalid"
    raise NotImplementedError("find_hijack")


if __name__ == "__main__":
    import routes
    for a in routes.ANNOUNCEMENTS:
        print(a["prefix"], "origin", a["origin"], "->", rpki_state(a["prefix"], a["origin"], routes.ROAS))
    print("hijack:", find_hijack(routes.ANNOUNCEMENTS, routes.ROAS))
