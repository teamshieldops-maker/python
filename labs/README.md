# 🖥 Real-OS Labs (Python Quest) — hands-on practice

The in-browser [Python Quest](https://teamshieldops-maker.github.io/python/) runs real
Python via Pyodide — but a browser has **no OS process model**, so it can't spawn
threads, fork processes, run `subprocess`, or open raw sockets. These labs cover
exactly that gap, in a **real Linux container with a true terminal**, and you
write the code yourself.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/teamshieldops-maker/python)

## How to practice

1. Click the badge above (or on GitHub: **Code → Codespaces → Create codespace on main**).
2. The devcontainer auto-installs dependencies (`scapy`, `cryptography`, `requests`, `pytest`).
3. In the terminal:

   ```bash
   cd labs
   python check.py        # shows ⏳ TODO for each unfinished lab
   ```
4. Open a lab file (e.g. `lab1_threads.py`), read the **YOUR TASK** block at the
   top, and implement the function(s) marked `TODO` / `raise NotImplementedError`.
5. Re-run `python check.py` (or `pytest -q`) until it reports **✅ complete**.
6. Stuck? The full answer is in [`solutions/`](./solutions) — peek, understand, then
   type it yourself.

No Codespace? Any Linux/macOS machine with Python 3.11+ works too:
`git clone`, `pip install -r ../requirements.txt`, `cd labs && python check.py`.

## The labs — what you implement

| File | You write | Real-OS capability | Security angle |
|------|-----------|--------------------|----------------|
| `lab1_threads.py` | `scan()` | OS threads (`ThreadPoolExecutor`) | Concurrent I/O-bound scanning |
| `lab2_multiprocessing.py` | `crack()` | Separate processes (bypass the GIL) | CPU-bound hash cracking in parallel |
| `lab3_subprocess.py` | `run_echo()`, `python_version()` | Launch real processes | Command injection vs safe arg lists |
| `lab4_sockets.py` | `_handle()`, `echo_client()` | Raw TCP sockets | A real client/server round-trip |

Done early? Open [`TASKS.md`](./TASKS.md) for extension challenges (real socket
probes, process pools, output streaming, TLS).
