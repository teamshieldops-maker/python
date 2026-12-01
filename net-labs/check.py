"""
Practice check-runner for the network real-OS labs.

Usage (in a Codespace or any Linux/macOS terminal):
    cd net-labs && python check.py

Edit the lab files (net_lab1_portscan.py ... net_lab3_protocol.py) to complete
each TODO, then re-run. Unfinished labs show "⏳ TODO"; finished ones PASS/FAIL.
Prefer pytest? `pytest -q` runs the same checks. Stuck? Open solutions/.
"""
import sys
import traceback

import net_lab1_portscan as l1
import net_lab2_packets as l2
import net_lab3_protocol as l3

_done = 0
_total = 0


def _ok(name, cond, detail=""):
    print(("  [PASS] " if cond else "  [FAIL] ") + name + (f"  -> {detail}" if (detail and not cond) else ""))
    if not cond:
        raise AssertionError(name)


def _check_lab1():
    srv, port = l1.open_listener()
    res = l1.scan("127.0.0.1", [port, 1])
    _ok("live listener detected as open", res.get(port) == "open", str(res))


def _check_lab2():
    fields = l2.parse(l2.to_bytes(l2.build_syn("10.0.0.1", "10.0.0.2", 443)))
    _ok("SYN crafted, serialized and parsed",
        fields == {"src": "10.0.0.1", "dst": "10.0.0.2", "dport": 443, "is_syn": True},
        str(fields))


def _check_lab3():
    p3 = l3.start_server()
    _ok("length-prefixed TCP round-trip",
        l3.send(p3, "hello protocol") == "HELLO PROTOCOL")


LABS = [
    ("net_lab1_portscan", "net_lab1_portscan.py", _check_lab1),
    ("net_lab2_packets", "net_lab2_packets.py", _check_lab2),
    ("net_lab3_protocol", "net_lab3_protocol.py", _check_lab3),
]


def main():
    global _done, _total
    failed = 0
    for name, filename, fn in LABS:
        _total += 1
        print(f"\n== {name} ==")
        try:
            fn()
            print(f"  ✅ {name} complete")
            _done += 1
        except NotImplementedError as e:
            print(f"  ⏳ TODO — open {filename} and complete it.  ({e})")
        except AssertionError:
            print(f"  ❌ not passing yet — keep going in {filename}.")
            failed += 1
        except Exception:
            print(f"  ❌ error running {filename}:")
            print("     " + "     ".join(traceback.format_exc().splitlines(True)))
            failed += 1

    print(f"\n{'='*40}\nProgress: {_done}/{_total} labs complete.")
    if _done == _total:
        print("🎉 All network labs done. Try the extensions in TASKS.md.")
    else:
        print("Finish the ⏳ TODO labs above, then re-run:  python check.py")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
