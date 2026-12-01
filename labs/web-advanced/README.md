# 🗡 Advanced Web Room — "LinkPreview"  (attack → defend)

Two high-impact bugs that show up constantly in real audits. Capture both flags,
then patch them.

Difficulty: **🔴 expert.** Do the **Web Exploitation room** first. Prereqs:
Python Quest *Safe Deserialization* (w23) + *Block SSRF* (w19); Network Quest
*SSRF to Metadata* (w12).

```bash
pip install -r ../../requirements.txt     # flask, requests
cd labs/web-advanced
python grade.py            # ATTACK — starts the app + internal metadata, runs your exploits
python grade.py defend     # DEFEND — patch app/vulnerable_app.py until both are blocked
```

## Phase 1 — ATTACK (implement in `exploit.py`)
| # | Endpoint | Bug | Technique |
|---|----------|-----|-----------|
| 1 | `/fetch?url=` | **SSRF** | make the server fetch the internal metadata service (in cloud, `169.254.169.254`) and read its flag |
| 2 | `/load` | **Insecure deserialization** | a pickle whose `__reduce__` runs a command = RCE; read the server's flag file |

## Phase 2 — DEFEND
Patch `app/vulnerable_app.py`: for SSRF, resolve the URL's host and refuse
private/loopback/link-local targets (and restrict schemes); for deserialization,
never `pickle.loads` untrusted input — accept JSON. Then `python grade.py defend`.
Reference: `solutions/patched_app.py`, walkthrough in `solutions/WALKTHROUGH.md`.

⚠️ Runs attacker input on purpose — Codespace/localhost only.
