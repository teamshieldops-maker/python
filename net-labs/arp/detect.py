"""
🧬 ARP SPOOFING / LAYER 2 — ✏️ PRACTICE FILE

ARP has no authentication, so any host can claim any IP. An attacker floods
gratuitous ARP replies saying "the gateway's IP is at MY mac" — now traffic to
the gateway flows through them (a man-in-the-middle). You'll both CRAFT a
spoofed reply and DETECT the attack in a capture.

Implement three functions (scapy):
  1. craft_arp_reply(src_ip, src_mac, dst_ip, dst_mac) -> an ARP reply (op=2)
     that claims src_ip is at src_mac.
  2. detect_spoofed_ip(pkts)   -> the IP that two different MACs both claim
  3. find_attacker_mac(pkts)   -> the MAC flooding replies for that IP (the poisoner)

    python grade.py            # checks your crafted packet + your detection on arp_capture.pcap

Prereqs (Network Quest → Layer 2 & Access Control, w21): ARP Poisoning; and the
scapy packet-crafting real-OS lab (net-labs/). Stuck? solutions/detect.py.
"""
from collections import Counter
from scapy.all import Ether, ARP, rdpcap  # noqa: F401


def craft_arp_reply(src_ip, src_mac, dst_ip, dst_mac):
    """Return an Ether/ARP reply (op=2) announcing src_ip is-at src_mac."""
    # TODO: Ether(src=src_mac, dst=dst_mac) / ARP(op=2, psrc=src_ip, hwsrc=src_mac,
    #                                             pdst=dst_ip, hwdst=dst_mac)
    raise NotImplementedError("craft_arp_reply")


def detect_spoofed_ip(pkts):
    """Return the IP address claimed (in ARP replies, op==2) by MORE THAN ONE MAC."""
    # TODO: build {psrc -> set(hwsrc)} over op==2 packets; return the IP with >1 MAC
    raise NotImplementedError("detect_spoofed_ip")


def find_attacker_mac(pkts):
    """Return the MAC that sent the MOST replies for the spoofed IP (the attacker)."""
    # TODO: for the spoofed IP, Counter the hwsrc of its replies; return the top MAC
    raise NotImplementedError("find_attacker_mac")


if __name__ == "__main__":
    import os
    pkts = rdpcap(os.path.join(os.path.dirname(os.path.abspath(__file__)), "arp_capture.pcap"))
    print("spoofed IP :", detect_spoofed_ip(pkts))
    print("attacker   :", find_attacker_mac(pkts))
