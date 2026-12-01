# 🧬 ARP Spoofing / Layer 2 Room — "Catch the MITM"

ARP has no authentication: any host can claim any IP. Attackers abuse this to
become a man-in-the-middle on the LAN. You'll craft a spoofed ARP reply and then
detect a poisoning attack in a capture.

Difficulty: **🟠 advanced.** Prereqs (Network Quest → **Layer 2 & Access
Control**, w21): ARP Poisoning, CAM/port security; and the scapy packet-crafting
real-OS lab (`net-labs/`).

```bash
pip install -r ../../requirements.txt     # scapy
cd net-labs/arp
python grade.py            # checks your crafted reply + detection on arp_capture.pcap
```

## Implement in `detect.py`
| # | Function | Does |
|---|----------|------|
| 1 | `craft_arp_reply(...)` | build an ARP reply (op=2) claiming an IP is at your MAC |
| 2 | `detect_spoofed_ip(pkts)` | the IP that two different MACs both claim |
| 3 | `find_attacker_mac(pkts)` | the MAC flooding replies for that IP (the poisoner) |

The tell: **one IP mapped to two MACs**, with the attacker's MAC sending a burst
of unsolicited replies. Goal: **3/3**. Rebuild the capture with `python
make_pcap.py`. Stuck? `solutions/detect.py` + [`WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).

## Defender takeaways
Dynamic ARP Inspection (DAI) + DHCP snooping on switches, static ARP for
gateways, and port security (limit MACs per port) stop this — exactly the w21
controls.
