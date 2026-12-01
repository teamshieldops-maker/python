# 🕵 Log Forensics Room — "Reconstruct the Intrusion"

An attacker brute-forced SSH, broke into an account, and exfiltrated a database.
Using only the logs, reconstruct what happened — the core of incident response.

Difficulty: **🟠 advanced** (parsing + reasoning). Prereqs (Python Quest):
*Regex on Logs* (w8), *Log Analytics / Counter* (w11), *Incident Response* (w16).
This lab is where you apply all three to a real timeline.

```bash
cd labs/forensics
python grade.py            # runs your investigate.py against auth.log + access.log
```

## Your findings — implement in `investigate.py`
| # | Function | Answer |
|---|----------|--------|
| 1 | `find_bruteforcer` | the IP with the most failed SSH logins |
| 2 | `find_compromised_account` | the account that IP then logged into successfully |
| 3 | `find_exfil_path` | the URL path of the largest (exfiltrated) response |

Read the raw logs yourself first (`auth.log`, `access.log`) — the story is all
there. Goal: **3/3**. Stuck? `solutions/investigate.py` +
[`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
