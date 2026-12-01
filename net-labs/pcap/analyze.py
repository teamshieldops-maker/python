"""
🛰 PACKET CAPTURE ANALYSIS — ✏️ PRACTICE FILE

`capture.pcap` is traffic from a compromised host. Analyse it with scapy and
answer three questions — a real DFIR triage:

  1. find_credentials(pkts)  -> "user:pass" leaked in a plaintext HTTP login
  2. find_c2_domain(pkts)    -> the command-and-control domain the host beacons to
  3. extract_exfil(pkts)     -> the FLAG{...} smuggled out via DNS exfiltration

    python grade.py            # loads the pcap, runs YOUR analysis, scores each

scapy crib:
  from scapy.all import rdpcap, DNSQR, Raw, TCP
  pkts = rdpcap("capture.pcap")
  pkt.haslayer(DNSQR) / pkt[DNSQR].qname      # DNS question name (bytes)
  pkt.haslayer(Raw)   / pkt[Raw].load         # raw TCP payload (HTTP bytes)
Stuck? solutions/analyze.py + solutions/WALKTHROUGH.md.
"""
import os
from scapy.all import rdpcap, DNSQR, Raw  # noqa: F401

HERE = os.path.dirname(os.path.abspath(__file__))


def load(path=None):
    """Read the capture; works from this dir or its solutions/ dir."""
    if path is None:
        for cand in (os.path.join(HERE, "capture.pcap"),
                     os.path.join(HERE, "..", "capture.pcap")):
            if os.path.exists(cand):
                path = cand
                break
    return rdpcap(path)


def find_credentials(pkts):
    """Return 'username:password' from the plaintext HTTP POST login.

    Find the packet with a Raw TCP payload containing 'username=' and
    'password='; pull both values out of the form body.
    """
    # TODO: scan pkts for Raw payloads; parse username=...&password=...
    raise NotImplementedError("find_credentials")


def find_c2_domain(pkts):
    """Return the C2 domain: the DNS name queried far more than any other."""
    # TODO: count DNSQR qnames across pkts; return the most frequent (as a str)
    raise NotImplementedError("find_c2_domain")


def extract_exfil(pkts):
    """Return the exfiltrated FLAG{...}.

    The flag was hex-encoded and sent as the first label of a DNS name under
    'exfil.evil.com'. Find that query, take the first label, hex-decode it.
    """
    # TODO: find qname matching <hex>.exfil.evil.com; bytes.fromhex(first_label).decode()
    raise NotImplementedError("extract_exfil")


if __name__ == "__main__":
    pkts = load()
    print("creds:", find_credentials(pkts))
    print("c2:   ", find_c2_domain(pkts))
    print("flag: ", extract_exfil(pkts))
