"""
📧 EMAIL AUTHENTICATION (SPF / DKIM / DMARC) — ✏️ PRACTICE FILE

Spoofed "from the CEO" email is how most business-email-compromise starts. SPF,
DKIM and DMARC are the three checks that stop it. Implement each, then the
pipeline decides whether to trust a message — and only a message that passes
DMARC should be believed.

Implement three functions:
  1. check_spf(sending_ip, spf_record)   -> "pass"/"fail" (is the IP authorized?)
  2. verify_dkim(msg, public_key_pem)     -> bool (does the RSA signature verify?)
  3. dmarc_verdict(msg, dns)              -> "pass"/"fail" (SPF or DKIM, ALIGNED)

    python grade.py            # runs your checks on a legit + a spoofed message

Prereqs (Network Quest): Email SPF/DKIM/DMARC (w24) and Cryptography & PKI (w22,
asymmetric signatures). Data is in messages.py. Stuck? solutions/auth.py.
"""
import base64
import ipaddress

from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes, serialization


def _canon(msg):
    """The exact header string the sender signed (keep this as-is)."""
    fields = ["from", "to", "subject", "date"]
    return "\n".join(f"{f}:{msg[f].strip().lower()}" for f in fields).encode()


def check_spf(sending_ip, spf_record):
    """Return 'pass' if sending_ip matches any ip4: mechanism in the SPF record,
    else 'fail'. The record looks like: v=spf1 ip4:198.51.100.0/24 ip4:203.0.113.5 -all"""
    # TODO: parse the ip4: tokens (CIDR or single IP) and test sending_ip against each
    raise NotImplementedError("check_spf")


def verify_dkim(msg, public_key_pem):
    """Return True iff msg['dkim_sig'] (base64) is a valid RSA-SHA256 signature over
    _canon(msg), using the published public key. A tampered header => verify fails."""
    # TODO: load the public key, base64-decode msg['dkim_sig'], and
    #       public_key.verify(sig, _canon(msg), padding.PKCS1v15(), hashes.SHA256())
    #       (return True on success, False if it raises)
    raise NotImplementedError("verify_dkim")


def dmarc_verdict(msg, dns):
    """Return 'pass' if the message is authenticated under DMARC, else 'fail'.

    DMARC passes when SPF passes AND is aligned, OR DKIM passes AND is aligned.
    'Aligned' here = the authenticating domain matches msg['from_domain'].
    (SPF authorizes the sending IP; its domain is msg['from_domain'] for this lab.
     DKIM's domain is msg['dkim_domain'].)
    """
    # TODO: compute spf = check_spf(...); dkim = verify_dkim(...); check alignment;
    #       return "pass"/"fail"
    raise NotImplementedError("dmarc_verdict")


if __name__ == "__main__":
    import messages as m
    print("legit DMARC :", dmarc_verdict(m.LEGIT, m.DNS))
    print("forged DMARC:", dmarc_verdict(m.FORGED, m.DNS))
