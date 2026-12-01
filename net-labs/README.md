# 🛰 Network Real-OS Labs — hands-on practice

The in-browser [Network Security Quest](https://teamshieldops-maker.github.io/python/network-security/)
teaches firewalls, subnetting and WAF rules interactively — but a browser has
**no sockets, threads, or packet stack**. These labs cover exactly that, in a
**real Linux container with a true terminal**, and you write the code yourself.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/teamshieldops-maker/python)

## How to practice

1. Click the badge (or on GitHub: **Code → Codespaces → Create codespace on main**).
2. The devcontainer auto-installs dependencies (`scapy`, `cryptography`, `requests`, `pytest`).
3. In the terminal:

   ```bash
   cd net-labs
   python check.py        # shows ⏳ TODO for each unfinished lab
   ```
4. Open a lab file, read the **YOUR TASK** block at the top, and implement the
   function(s) marked `TODO` / `raise NotImplementedError`.
5. Re-run `python check.py` (or `pytest -q`) until it reports **✅ complete**.
6. Stuck? The full answer is in [`solutions/`](./solutions) — peek, understand, then
   type it yourself.

## The labs — what you implement

| File | You write | Real capability | Security angle |
|------|-----------|-----------------|----------------|
| `net_lab1_portscan.py` | `scan()` | Real sockets + threads | Concurrent TCP connect scanner |
| `net_lab2_packets.py` | `build_syn()`, `parse()` | scapy packet craft/dissect | Build & parse a TCP SYN (SYN-scan primitive) |
| `net_lab3_protocol.py` | `_handle_framed()`, `send()` | Framed TCP protocol | Length-prefixed messaging over a byte stream |

Done early? Open [`TASKS.md`](./TASKS.md) for extension challenges (UDP scan, banner
grabbing, TLS wrapping, a scapy pcap dissector).
