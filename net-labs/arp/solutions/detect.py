"""Reference solution — ARP spoofing craft + detection."""
from collections import Counter, defaultdict
from scapy.all import Ether, ARP, rdpcap  # noqa: F401


def craft_arp_reply(src_ip, src_mac, dst_ip, dst_mac):
    return Ether(src=src_mac, dst=dst_mac) / ARP(
        op=2, psrc=src_ip, hwsrc=src_mac, pdst=dst_ip, hwdst=dst_mac)


def detect_spoofed_ip(pkts):
    ip_to_macs = defaultdict(set)
    for p in pkts:
        if p.haslayer(ARP) and p[ARP].op == 2:
            ip_to_macs[p[ARP].psrc].add(p[ARP].hwsrc.lower())
    for ip, macs in ip_to_macs.items():
        if len(macs) > 1:
            return ip
    return None


def find_attacker_mac(pkts):
    spoofed = detect_spoofed_ip(pkts)
    counts = Counter()
    for p in pkts:
        if p.haslayer(ARP) and p[ARP].op == 2 and p[ARP].psrc == spoofed:
            counts[p[ARP].hwsrc.lower()] += 1
    return counts.most_common(1)[0][0] if counts else None


if __name__ == "__main__":
    import os
    pkts = rdpcap(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "arp_capture.pcap"))
    print("spoofed IP :", detect_spoofed_ip(pkts))
    print("attacker   :", find_attacker_mac(pkts))
