"""Reference solution — DNS spoofing detection."""
import os
from collections import defaultdict
from scapy.all import IP, DNS, DNSQR, DNSRR, rdpcap  # noqa: F401


def _answers(pkts):
    for p in pkts:
        if p.haslayer(DNS) and p[DNS].qr == 1 and p[DNS].ancount and p.haslayer(IP):
            rr = p[DNS].an
            try:
                yield rr.rrname.decode().rstrip("."), str(rr.rdata), p[IP].src
            except Exception:
                pass


def detect_spoofed_domain(pkts):
    by_name = defaultdict(set)
    for name, ip, _src in _answers(pkts):
        by_name[name].add(ip)
    for name, ips in by_name.items():
        if len(ips) > 1:
            return name
    return None


def find_rogue_answer(pkts, trusted_resolver):
    spoofed = detect_spoofed_domain(pkts)
    for name, ip, src in _answers(pkts):
        if name == spoofed and src != trusted_resolver:
            return ip
    return None


if __name__ == "__main__":
    pkts = rdpcap(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "dns_capture.pcap"))
    print("spoofed domain:", detect_spoofed_domain(pkts))
    print("rogue answer  :", find_rogue_answer(pkts, "10.0.0.53"))
