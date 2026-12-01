# Extension challenges

Each lab ships working so you can run it immediately. Now make it yours — the
`check.py` / `pytest` suite still has to pass (extend the tests as you go).

## Lab 1 — threads
- Add a real `socket`-based TCP connect check instead of `time.sleep` and probe
  actual `host:port` pairs; mark open/closed/timeout.
- Bound concurrency with a `threading.Semaphore` (don't open 1000 sockets at once).
- Compare wall-clock time at `workers=1` vs `workers=16`.

## Lab 2 — multiprocessing
- Switch to `concurrent.futures.ProcessPoolExecutor` and compare.
- Time threads vs processes on this CPU-bound job — explain why threads don't help (GIL).
- Add a progress counter shared across workers (`multiprocessing.Value`).

## Lab 3 — subprocess
- Capture a non-zero exit code and raise with a useful message.
- Prove the injection point: show that `shell=True` with an f-string WOULD run
  `;`-chained commands (use a harmless `echo`), then keep the safe list form.
- Stream output line-by-line with `Popen` instead of buffering.

## Lab 4 — sockets
- Make the server handle multiple clients (loop + a thread per connection).
- Add a 2-second timeout and handle a client that never sends.
- Wrap the socket in TLS with the `ssl` module and a self-signed cert.
