# 🖥️ Real-OS Labs (Python Quest)

The in-browser quest ([Python Quest](https://teamshieldops-maker.github.io/python/)) runs real
Python via Pyodide — but a browser has **no OS process model**, so it can't spawn
threads, fork processes, run `subprocess`, or open raw sockets. These labs cover
exactly that gap, in a **real Linux container with a true terminal**.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/teamshieldops-maker/python)

## Run it

1. Click the badge above (or on GitHub: **Code → Codespaces → Create codespace**).
2. The devcontainer auto-installs dependencies (`cryptography`, `requests`, `pytest`).
3. In the terminal:

   ```bash
   cd labs
   python check.py      # zero-dependency checker, prints PASS/FAIL
   # or
   pytest -q            # same checks via pytest
   ```

No Codespace? Any Linux/macOS machine with Python 3.11+ works too:
`git clone`, `pip install -r requirements.txt`, `cd labs && python check.py`.

## The labs

| File | Real-OS capability | Security angle |
|------|--------------------|----------------|
| `lab1_threads.py` | OS threads (`ThreadPoolExecutor`) | Concurrent I/O-bound scanning |
| `lab2_multiprocessing.py` | Separate processes (bypass the GIL) | CPU-bound hash cracking in parallel |
| `lab3_subprocess.py` | Launch real processes | Command injection vs safe arg lists |
| `lab4_sockets.py` | Raw TCP sockets | A real client/server round-trip |

Then open [`TASKS.md`](./TASKS.md) for extension challenges.
