# 🛰️ Network Real-OS Labs

The in-browser [Network Security Quest](https://teamshieldops-maker.github.io/python/network-security/)
teaches firewalls, subnetting and WAF rules interactively — but a browser has
**no sockets, threads, or packet stack**. These labs cover exactly that, in a
**real Linux container with a true terminal**.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/teamshieldops-maker/python)

## Run it

1. Click the badge (or on GitHub: **Code → Codespaces → Create codespace on main**).
2. The devcontainer auto-installs dependencies (`scapy`, `cryptography`, `requests`, `pytest`).
3. In the terminal:

   ```bash
   cd net-labs
   python check.py      # zero-extra-dep checker, prints PASS/FAIL
   # or
   pytest -q
   ```

## The labs

| File | Real capability | Security angle |
|------|-----------------|----------------|
| `net_lab1_portscan.py` | Real sockets + threads | Concurrent TCP connect scanner |
| `net_lab2_packets.py` | scapy packet craft/dissect | Build & parse a TCP SYN (SYN-scan primitive) |
| `net_lab3_protocol.py` | Framed TCP protocol | Length-prefixed messaging over a byte stream |

Then open [`TASKS.md`](./TASKS.md) for extension challenges (UDP scan, banner
grabbing, TLS wrapping, a scapy pcap dissector).
