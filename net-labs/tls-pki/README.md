# 🔐 TLS & PKI Room — "Build the Chain of Trust"

Every HTTPS connection rests on a CA signing a server certificate and a client
validating it. Here you build that chain yourself and then use it for a **real
TLS handshake** — if your PKI is correct, the client reads the flag over the
encrypted channel.

Difficulty: **🟠 advanced.** Prereqs (Network Quest → **Cryptography & PKI**, w22):
Symmetric vs Asymmetric, the TLS Handshake, Certificate Chains & Trust,
Revocation. Also Secure Protocols (w5) and mutual TLS (w11).

```bash
pip install -r ../../requirements.txt     # cryptography
cd net-labs/tls-pki
python grade.py
```

## Implement in `pki.py`
| # | Function | Does |
|---|----------|------|
| 1 | `make_ca()` | create a self-signed CA (key + cert, `BasicConstraints ca=True`) |
| 2 | `issue_cert(ca_key, ca_cert, hostname)` | issue a server cert **signed by the CA**, SAN = hostname |
| 3 | `verify_chain(cert, ca_cert, hostname)` | True only if signed-by-CA **and** in validity window **and** hostname matches |

The grader checks `verify_chain` against a valid cert and three bad ones — wrong
hostname, **expired**, and signed by an **untrusted CA** — then stands up a real
`ssl` server with your cert and connects a verifying client. Goal: **2/2 parts**.

Stuck? `solutions/pki.py` + [`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
