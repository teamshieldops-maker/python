# 🛰 BGP Hijack / RPKI Room — "Whose Route Is It?"

BGP believes whatever an AS announces, so a network can claim someone else's IP
space and hijack their traffic — it's happened to banks, crypto exchanges and
whole countries. RPKI stops it: prefixes are cryptographically authorized to an
origin AS via ROAs, and routers mark announcements valid / invalid / unknown.

Difficulty: **🟠 advanced.** Prereqs (Network Quest): **BGP Hijacking & RPKI**
(w23); uses `ipaddress` (Python Quest *Subnets the Right Way*).

```bash
cd net-labs/bgp
python grade.py            # runs your validation over the announcements + ROAs
```

## Implement in `bgp.py`
| # | Function | Does |
|---|----------|------|
| 1 | `rpki_state(prefix, origin, roas)` | `valid` / `invalid` / `unknown` per RFC 6811 |
| 2 | `find_hijack(announcements, roas)` | the announcement that comes back `invalid` |

The dataset has a valid route, a valid longer-path route, a prefix with **no ROA**
(unknown), and a **hijack**: `203.0.113.0/24` announced by `AS64666` when the ROA
authorizes only `AS64500`. Goal: **2/2**. Data in `routes.py`.
Stuck? `solutions/bgp.py` + [`WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
