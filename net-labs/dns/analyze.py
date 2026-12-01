"""
🌐 DNS SPOOFING — ✏️ PRACTICE FILE

A client looked up bank.example.com and got TWO answers: the real resolver's,
and a forged one injected by a rogue server (cache poisoning). If the client
believes the forgery, it connects to the attacker. Find the attack in the capture.

Implement two functions (scapy):
  1. detect_spoofed_domain(pkts)                 -> the domain that got CONFLICTING answers
  2. find_rogue_answer(pkts, trusted_resolver)   -> the answer IP that came from a
                                                    server OTHER than the trusted resolver

    python grade.py            # runs your analysis on dns_capture.pcap

Prereqs (Network Quest): "Something in the DNS" (w11), DNSSEC vs DoH (w5), and
the scapy packet lab. Stuck? solutions/analyze.py.
"""
import os
from collections import defaultdict
from scapy.all import IP, DNS, DNSQR, DNSRR, rdpcap  # noqa: F401


def _answers(pkts):
    """Yield (qname, answer_ip, server_src_ip) for every DNS response (op=answer)."""
    for p in pkts:
        if p.haslayer(DNS) and p[DNS].qr == 1 and p[DNS].ancount and p.haslayer(IP):
            rr = p[DNS].an
            try:
                yield rr.rrname.decode().rstrip("."), str(rr.rdata), p[IP].src
            except Exception:
                pass


def detect_spoofed_domain(pkts):
    """Return the domain name that received two or more DIFFERENT answer IPs."""
    # TODO: build {domain -> set(answer_ips)} using _answers(pkts); return the one with >1 IP
    raise NotImplementedError("detect_spoofed_domain")


def find_rogue_answer(pkts, trusted_resolver):
    """Return the answer IP that was served by a source OTHER than trusted_resolver."""
    # TODO: iterate _answers(pkts); return the answer_ip whose server_src != trusted_resolver
    raise NotImplementedError("find_rogue_answer")


if __name__ == "__main__":
    pkts = rdpcap(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dns_capture.pcap"))
    print("spoofed domain:", detect_spoofed_domain(pkts))
    print("rogue answer  :", find_rogue_answer(pkts, "10.0.0.53"))
