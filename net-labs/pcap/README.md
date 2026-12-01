# 🛰 Packet Capture Analysis Room — "Catch the Intruder"

`capture.pcap` is traffic pulled off a compromised host. Do the DFIR triage with
scapy: recover the leaked credentials, identify the C2 domain the host beacons
to, and extract the data that was smuggled out over DNS.

Difficulty: **🟡 intermediate.** Reinforces: Network Quest *traffic analysis*,
packets/protocols, and the DNS/C2 material.

```bash
pip install -r ../../requirements.txt     # scapy
cd net-labs/pcap
python grade.py            # runs your analyze.py against the capture, scores 3 findings
```

## Your findings — implement in `analyze.py`
| # | Function | Find |
|---|----------|------|
| 1 | `find_credentials` | `user:pass` leaked in a plaintext HTTP POST login |
| 2 | `find_c2_domain` | the domain queried far more than any other (the beacon) |
| 3 | `extract_exfil` | the `FLAG{...}` hex-encoded in a DNS name under `exfil.evil.com` |

Open the capture by hand too — in a Codespace you can also run
`tshark -r capture.pcap` to eyeball it, then prove each finding in code.

Stuck? `solutions/analyze.py` and [`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
Rebuild the capture any time with `python make_pcap.py`.
