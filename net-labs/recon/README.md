# 🔎 Service Enumeration Room — "Map the Host"

Recon is step one of every engagement: find open ports, grab banners, and
fingerprint services. You build the primitives yourself, then loot the flag a
misconfigured service leaks in its banner.

Difficulty: **🟡 intermediate.** Prereqs (Network Quest): Ports / TCP-UDP (w1),
Spot the Scan (w6), and the real-OS port-scanner lab (`net-labs/`).

```bash
cd net-labs/recon
python grade.py            # spins up services, runs your scan.py, scores 3 objectives
```

## Implement in `scan.py`
| # | Function | Does |
|---|----------|------|
| 1 | `scan(host, ports)` | TCP connect-scan → sorted list of open ports |
| 2 | `grab_banner(host, port)` | read the banner a service sends on connect |
| 3 | `find_service_flag(host, ports)` | scan + read banners → the leaked `FLAG{...}` |

## The real tool (in a Codespace)
Everything here is what `nmap` automates. Once you've built the primitives, run
the real thing against the same idea:
```bash
sudo apt-get install -y nmap      # preinstalled on many images
nmap -sV -p- 127.0.0.1            # full TCP scan + service/version detection
```
Compare nmap's service/version output to your banner grabs.

Goal: **3/3.** Stuck? `solutions/scan.py` + [`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
