# Walkthrough — Lock Down the Host (spoilers)

The grader gives you an empty chain `LABFW` that all INPUT traffic passes
through. You fill it with the policy:

```bash
iptables -A LABFW -p tcp --dport 18080 -j ACCEPT   # web
iptables -A LABFW -p tcp --dport 18022 -j ACCEPT   # mgmt SSH
iptables -A LABFW -p tcp --dport 19000:19999 -j DROP  # internal range
```

## Why this order
iptables evaluates a chain top-to-bottom and stops at the first match. If the
broad `DROP 19000:19999` came first it wouldn't touch 18080/18022 (they're
outside the range) — but the general rule is: **specific ACCEPTs before broad
DROPs.** Flip them in a policy where ranges overlap and you'll either lock
yourself out or leave a hole. That's the "Order Matters" lesson made real.

## Real-world mapping
- `-j DROP` silently blackholes (connections time out) vs `-j REJECT` which
  replies refused. Scanners can tell the difference — DROP looks "filtered".
- A production host uses a **default-deny** INPUT policy (`-P INPUT DROP`) plus
  `-m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT`, then explicit ACCEPTs.
  This lab scopes to a chain so it can't lock you out, but the pattern is the same.
- Expose only what you must; everything else denied. Pair this with the recon
  lab: the ports you leave open are exactly what an attacker's scan will find.
