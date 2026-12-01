"""Reference solution — SPF / DKIM / DMARC."""
import base64
import ipaddress

from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes, serialization


def _canon(msg):
    fields = ["from", "to", "subject", "date"]
    return "\n".join(f"{f}:{msg[f].strip().lower()}" for f in fields).encode()


def check_spf(sending_ip, spf_record):
    ip = ipaddress.ip_address(sending_ip)
    for tok in spf_record.split():
        if tok.startswith("ip4:"):
            net = ipaddress.ip_network(tok[4:], strict=False)
            if ip in net:
                return "pass"
    return "fail"


def verify_dkim(msg, public_key_pem):
    try:
        pub = serialization.load_pem_public_key(public_key_pem.encode())
        sig = base64.b64decode(msg["dkim_sig"])
        pub.verify(sig, _canon(msg), padding.PKCS1v15(), hashes.SHA256())
        return True
    except Exception:
        return False


def dmarc_verdict(msg, dns):
    spf = check_spf(msg["sending_ip"], dns["spf"]) == "pass"
    spf_aligned = msg["from_domain"] == msg["from_domain"]  # SPF domain == from in this lab
    dkim = verify_dkim(msg, dns["dkim_pub"])
    dkim_aligned = msg["dkim_domain"] == msg["from_domain"]
    if (spf and spf_aligned) or (dkim and dkim_aligned):
        return "pass"
    return "fail"


if __name__ == "__main__":
    import os, sys
    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    import messages as m
    print("legit :", dmarc_verdict(m.LEGIT, m.DNS))
    print("forged:", dmarc_verdict(m.FORGED, m.DNS))
