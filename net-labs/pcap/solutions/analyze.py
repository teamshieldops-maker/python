"""Reference solution — packet capture analysis with scapy."""
import os
import re
from collections import Counter

from scapy.all import rdpcap, DNSQR, Raw

HERE = os.path.dirname(os.path.abspath(__file__))


def load(path=None):
    if path is None:
        for cand in (os.path.join(HERE, "capture.pcap"),
                     os.path.join(HERE, "..", "capture.pcap")):
            if os.path.exists(cand):
                path = cand
                break
    return rdpcap(path)


def find_credentials(pkts):
    for p in pkts:
        if p.haslayer(Raw):
            body = bytes(p[Raw].load).decode("latin-1")
            if "username=" in body and "password=" in body:
                u = re.search(r"username=([^&\s]+)", body).group(1)
                pw = re.search(r"password=([^&\s]+)", body).group(1)
                return f"{u}:{pw}"
    return None


def find_c2_domain(pkts):
    counts = Counter()
    for p in pkts:
        if p.haslayer(DNSQR):
            name = p[DNSQR].qname.decode().rstrip(".")
            counts[name] += 1
    return counts.most_common(1)[0][0] if counts else None


def extract_exfil(pkts):
    for p in pkts:
        if p.haslayer(DNSQR):
            name = p[DNSQR].qname.decode().rstrip(".")
            m = re.match(r"^([0-9a-fA-F]+)\.exfil\.evil\.com$", name)
            if m:
                return bytes.fromhex(m.group(1)).decode()
    return None


if __name__ == "__main__":
    pkts = load()
    print("creds:", find_credentials(pkts))
    print("c2:   ", find_c2_domain(pkts))
    print("flag: ", extract_exfil(pkts))
