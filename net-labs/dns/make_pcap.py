"""Generates dns_capture.pcap for the DNS spoofing room (scapy, no network)."""
import os
from scapy.all import IP, UDP, DNS, DNSQR, DNSRR, wrpcap

HERE = os.path.dirname(os.path.abspath(__file__))
CLIENT = "10.0.0.10"
RESOLVER = "10.0.0.53"
ROGUE = "10.6.6.6"

pkts = []


def query(qname, sport):
    return IP(src=CLIENT, dst=RESOLVER) / UDP(sport=sport, dport=53) / DNS(rd=1, qd=DNSQR(qname=qname))


def answer(qname, ip, src, sport):
    return (IP(src=src, dst=CLIENT) / UDP(sport=53, dport=sport) /
            DNS(qr=1, aa=1, qd=DNSQR(qname=qname), an=DNSRR(rrname=qname, rdata=ip, ttl=300)))


# legit lookups
pkts.append(query("good.example.com", 51000))
pkts.append(answer("good.example.com", "198.51.100.20", RESOLVER, 51000))
pkts.append(query("bank.example.com", 51001))
pkts.append(answer("bank.example.com", "93.184.216.34", RESOLVER, 51001))   # real answer

# the poisoning: a rogue server injects a different answer for bank.example.com
pkts.append(answer("bank.example.com", "6.6.6.6", ROGUE, 51001))

wrpcap(os.path.join(HERE, "dns_capture.pcap"), pkts)
print(f"wrote dns_capture.pcap: {len(pkts)} packets; spoofed=bank.example.com rogue_ip=6.6.6.6 rogue_src={ROGUE}")
