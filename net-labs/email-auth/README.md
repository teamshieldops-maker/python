# 📧 Email Authentication Room — "Stop the Spoofed CEO"

Business email compromise starts with a forged "from the CEO" message. SPF, DKIM
and DMARC are the three checks that catch it. You implement each, then the DMARC
pipeline decides whether to trust a message — and only an authenticated message
should be believed (that's where the flag is).

Difficulty: **🟠 advanced.** Prereqs (Network Quest): **Email: SPF, DKIM & DMARC**
(w24) and **Cryptography & PKI** (w22 — asymmetric signatures).

```bash
pip install -r ../../requirements.txt     # cryptography
cd net-labs/email-auth
python grade.py            # runs your checks on a legit + a spoofed message
```

## Implement in `auth.py`
| # | Function | Does |
|---|----------|------|
| 1 | `check_spf(ip, record)` | is the sending IP in the domain's authorized `ip4:` set? |
| 2 | `verify_dkim(msg, pubkey)` | does the RSA-SHA256 signature over the signed headers verify? |
| 3 | `dmarc_verdict(msg, dns)` | SPF **or** DKIM passes **and** is aligned with the From domain → pass |

The spoofed message fails on every axis: unauthorized IP (SPF), a tampered
subject that breaks the signature (DKIM), so DMARC rejects it. Goal: **4/4**.
Data in `messages.py`. Stuck? `solutions/auth.py` + [`WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
