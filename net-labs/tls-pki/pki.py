"""
🔐 TLS & PKI — ✏️ PRACTICE FILE

Build the chain of trust the whole web runs on: a Certificate Authority, a
server certificate it signs, and the validation logic a client uses to decide
whether to trust a cert. The grader then stands up a REAL TLS server with your
cert and connects a client that verifies against your CA — if your PKI is
correct, it reads the flag over the encrypted channel.

Implement three functions (use the `cryptography` library's x509 API):
  1. make_ca()                               -> (ca_private_key, ca_certificate)
  2. issue_cert(ca_key, ca_cert, hostname)   -> (key, cert) signed by the CA, with
                                                a SubjectAltName DNS = hostname
  3. verify_chain(cert, ca_cert, hostname)   -> bool: signed by ca_cert AND
                                                currently valid AND matches hostname

    python grade.py            # checks verify_chain, then does a real TLS handshake

Prereqs (Network Quest → Cryptography & PKI, w22): Symmetric vs Asymmetric, the
TLS Handshake, Certificate Chains & Trust. Stuck? solutions/pki.py + WALKTHROUGH.md.
"""
import datetime

from cryptography import x509
from cryptography.x509.oid import NameOID
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import rsa, padding


def make_ca(name="Lab Root CA"):
    """Create a self-signed CA: return (private_key, ca_certificate).
    The cert must be self-signed and carry BasicConstraints(ca=True)."""
    # TODO: generate an RSA key; build a self-signed cert (subject == issuer),
    #       valid now..+10y, with BasicConstraints(ca=True); sign with the key.
    raise NotImplementedError("make_ca")


def issue_cert(ca_key, ca_cert, hostname, valid_days=365):
    """Issue a server cert for `hostname`, SIGNED BY THE CA. Return (key, cert).
    Include SubjectAltName DNS=hostname and BasicConstraints(ca=False)."""
    # TODO: new RSA key; builder subject CN=hostname, issuer = ca_cert.subject,
    #       SAN DNSName(hostname); .sign(ca_key, SHA256()).
    raise NotImplementedError("issue_cert")


def verify_chain(cert, ca_cert, hostname):
    """Return True only if ALL hold, else False:
       (a) ca_cert's public key verifies cert.signature,
       (b) now is within cert's validity window,
       (c) hostname is in the cert's SAN (or CN)."""
    # TODO: ca_cert.public_key().verify(cert.signature, cert.tbs_certificate_bytes,
    #            padding.PKCS1v15(), cert.signature_hash_algorithm)  (catch failures)
    #       check not_valid_before <= utcnow() <= not_valid_after
    #       check hostname in SAN DNSNames / CN
    raise NotImplementedError("verify_chain")
