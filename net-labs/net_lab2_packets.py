"""
Net Lab 2 — Craft and dissect packets with scapy (in memory, no root).  ✏️ PRACTICE

Browsers have no packet stack. In a Codespace you build real protocol headers,
serialize them to bytes, and parse them back — the heart of packet analysis and
of tools like a SYN scanner.

YOUR TASK
---------
Implement two functions using scapy's IP and TCP layers:

  build_syn(src, dst, dport):
    - Return an IP/TCP SYN packet: IP(src=src, dst=dst) / TCP(dport=dport, flags="S").

  parse(raw):
    - Parse raw IP bytes back with `IP(raw)` and return a dict:
        {"src": <ip src>, "dst": <ip dst>, "dport": <int tcp dport>,
         "is_syn": <bool: is the SYN flag set?>}
    - Hint: pkt[IP].src, pkt[TCP].dport, bool(pkt[TCP].flags.S)

`to_bytes()` (serialize) is written for you.

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/net_lab2_packets.py
"""
from scapy.all import IP, TCP  # noqa: F401  (you'll use these)


def build_syn(src, dst, dport):
    """Build an IP/TCP SYN packet (the probe a SYN scan sends)."""
    # TODO: return IP(src=src, dst=dst) / TCP(dport=dport, flags="S")
    raise NotImplementedError("Implement build_syn() — see the TASK in this file's docstring.")


def to_bytes(pkt):
    """Serialize a packet to wire bytes. (Provided.)"""
    return bytes(pkt)


def parse(raw):
    """Parse raw IP bytes back into the fields that matter."""
    # TODO: pkt = IP(raw); return {"src":..., "dst":..., "dport":..., "is_syn":...}
    raise NotImplementedError("Implement parse() — see the TASK in this file's docstring.")


if __name__ == "__main__":
    pkt = build_syn("10.0.0.1", "10.0.0.2", 443)
    print("parsed:", parse(to_bytes(pkt)))
