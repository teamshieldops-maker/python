# 🌐 DNS Spoofing Room — "Who Do You Trust?"

A client resolved `bank.example.com` and received **two** answers: the real
resolver's, and a forged one injected by a rogue server (cache poisoning). If it
believes the forgery it connects to the attacker. Find the attack in the capture.

Difficulty: **🟡→🟠 intermediate/advanced.** Prereqs (Network Quest): "Something
in the DNS" (w11), DNSSEC vs DoH (w5), and the scapy packet lab (`net-labs/`).

```bash
pip install -r ../../requirements.txt     # scapy
cd net-labs/dns
python grade.py            # runs your analyze.py against dns_capture.pcap
```

## Implement in `analyze.py`
| # | Function | Does |
|---|----------|------|
| 1 | `detect_spoofed_domain(pkts)` | the domain that got two *different* answer IPs |
| 2 | `find_rogue_answer(pkts, trusted_resolver)` | the answer IP served by a non-resolver source |

The tell: **one name, two answers**, one of them from a source that isn't your
resolver. Goal: **2/2**. Rebuild with `python make_pcap.py`. Stuck?
`solutions/analyze.py` + [`WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).

## Defender takeaways
DNSSEC signs records so forgeries fail validation; DoH/DoT encrypts the channel;
and source-port/txid randomisation makes off-path poisoning far harder.
