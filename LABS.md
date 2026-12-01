# 🧪 Hands-On Lab Program — the "do it for real" track

The in-browser quests teach the concepts with interactive exercises. **This lab
program is where you prove them with your hands**, TryHackMe/HackTheBox style:
real targets running in a real Linux container, real tools, **flags you capture
by actually exploiting things**, and then you *defend* — patch the target until
the attacks stop working.

Everything runs free in **GitHub Codespaces** (a real Ubuntu box with a true
terminal) — no local install, no VM.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/teamshieldops-maker/python)

```bash
# once per Codespace:
pip install -r requirements.txt
```

## How the labs work

- **Attack → Defend.** You first exploit the target to capture flags, then switch
  sides and patch it. Security is both halves.
- **Flags.** Each objective hides a `FLAG{...}` you can only get by pulling off the
  technique. A grader verifies it (by hash — it never just hands you the answer).
- **A grader per lab** (`grade.py` / `check.py`) starts the target, scores you,
  and shows `⏳ TODO → ✅`. **A `solutions/` folder** has the worked attack, the
  patched target, and a walkthrough for when you're stuck.
- **CI-verified.** Every lab's reference attack *and* fix run on GitHub's Linux
  runners on each push, so the labs genuinely work (not just on my machine).

## The path — beginner → advanced

Follow it top to bottom. Each lab names the quest world(s) it cashes in.

| Lab | Status | Level | You do | Reinforces |
|-----|--------|-------|--------|------------|
| **Real-OS Python** (`labs/`) | ✅ built | 🟢 beginner | Implement threads / multiprocessing / subprocess / sockets | Python Quest: concurrency, secure subprocess |
| **Real-OS Network** (`net-labs/`) | ✅ built | 🟢 beginner | Build a port scanner, craft/dissect packets (scapy), frame a TCP protocol | Network Quest: sockets, packets, protocols |
| **Web Exploitation: Sprocket Shop** (`labs/web-exploit/`) | ✅ built | 🟡 intermediate | Capture 6 flags via SQLi, command injection, path traversal, SSTI, JWT forgery, IDOR — then patch all 6 | Python Quest *Secure Coding*; Network Quest *WAF & AppSec* |
| **Password Cracking** (`labs/crack/`) | ✅ built | 🟡→🟠 intermediate/advanced | Crack a mixed-scheme dump with a rule engine, decrypt the admin vault; then build salted+stretched storage | Python Quest *crypto/hashing*, *Secure Coding* |
| **Packet Capture Analysis** (`net-labs/pcap/`) | ✅ built | 🟡 intermediate | Hunt leaked creds, a C2 beacon, and DNS exfiltration in a real `.pcap` with scapy | Network Quest *traffic analysis* |
| **ARP Spoofing / Layer 2** (`net-labs/arp/`) | ✅ built | 🟠 advanced | Craft a spoofed ARP reply and detect LAN ARP poisoning (IP↔MAC conflict) with scapy | Network Quest *Layer 2 & Access Control* (w21) |
| **TLS & PKI** (`net-labs/tls-pki/`) | ✅ built | 🟠 advanced | Build a CA, issue & validate certs, reject bad ones, then complete a real TLS handshake | Network Quest *Cryptography & PKI* (w22), *Secure Protocols*, *mTLS* |
| **Email Auth (SPF/DKIM/DMARC)** (`net-labs/email-auth/`) | ✅ built | 🟠 advanced | Implement SPF, verify a DKIM RSA signature, and a DMARC verdict that rejects a spoofed-CEO email | Network Quest *Email SPF/DKIM/DMARC* (w24), *PKI* (w22) |
| **DNS Spoofing** (`net-labs/dns/`) | ✅ built | 🟡→🟠 intermediate/advanced | Catch DNS cache poisoning — one name, two answers — and name the rogue server's IP | Network Quest *Something in the DNS* (w11), *DNSSEC/DoH* (w5) |
| **BGP Hijack / RPKI** (`net-labs/bgp/`) | ✅ built | 🟠 advanced | Implement RPKI origin validation (valid/invalid/unknown) and flag a prefix hijack | Network Quest *BGP Hijacking & RPKI* (w23) |
| **Breaking Weak Crypto** (`labs/crypto-break/`) | ✅ built | 🟠 advanced | Recover a two-time-pad message (keystream reuse) and byte-at-a-time decrypt an AES-ECB secret; then use AEAD | Python Quest *Secure Coding* (XOR & ECB lessons) |
| **Log Forensics / Incident** (`labs/forensics/`) | ✅ built | 🟠 advanced | Reconstruct an SSH brute-force → compromise → exfiltration from real logs | Python Quest *Regex on Logs*, *Log Analytics*, *Incident Response* |
| **Service Enumeration** (`net-labs/recon/`) | ✅ built | 🟡 intermediate | Build a connect-scanner + banner-grabber, fingerprint services, loot a leaked flag (nmap for real in Codespaces) | Network Quest *ports/TCP-UDP*, *Spot the Scan* |
| **Firewall / iptables** (`net-labs/firewall/`) | ✅ built | 🟠 advanced | Write real `iptables` rules to enforce an allow/deny policy a grader tests live | Network Quest *Firewalls & ACLs* (w3) |
| **Advanced Web: SSRF / deserialization** (`labs/web-advanced/`) | ✅ built | 🔴 expert | SSRF to internal metadata + pickle-deserialization RCE; then mitigate both | Python Quest *Safe Deserialization*/*Block SSRF*; Network Quest *SSRF to Metadata* |

**Legend:** ✅ built & CI-verified. **All 15 rooms are complete** — 6 Python-side
and 9 network-side — every one runs green on GitHub's Linux runners on each push.

By the end you'll have attacked and hardened web apps, cracked hashes, broken
and fixed crypto, analysed real traffic, enumerated and firewalled services, and
investigated an incident — the same muscles THM/HTB build, with a defender's
"now fix it" half that most ranges skip. Each room names the quest world(s) that
teach its prerequisites, so if you follow the quests in order first, you'll have
everything you need to finish the labs.

> ⚠️ **Rules of engagement.** The vulnerable targets run attacker input on
> purpose. Only run them inside your Codespace / a machine you own. Never deploy
> them or point tools at systems you're not authorised to test.
