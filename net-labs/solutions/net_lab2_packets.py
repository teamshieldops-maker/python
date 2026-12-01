"""
Net Lab 2 — Craft and dissect packets with scapy (in memory, no root needed).

Browsers have no packet stack. In a Codespace you build real protocol headers,
serialize them to bytes, and parse them back — the heart of packet analysis and
tools like a SYN scanner.
"""
from scapy.all import IP, TCP


def build_syn(src, dst, dport):
    """Build an IP/TCP SYN packet (the probe a SYN scan sends)."""
    return IP(src=src, dst=dst) / TCP(dport=dport, flags="S")


def to_bytes(pkt):
    """Serialize a packet to wire bytes."""
    return bytes(pkt)


def parse(raw):
    """Parse raw IP bytes back into the fields that matter."""
    pkt = IP(raw)
    return {
        "src": pkt[IP].src,
        "dst": pkt[IP].dst,
        "dport": int(pkt[TCP].dport),
        "is_syn": bool(pkt[TCP].flags.S),
    }


if __name__ == "__main__":
    pkt = build_syn("10.0.0.1", "10.0.0.2", 443)
    print("parsed:", parse(to_bytes(pkt)))
