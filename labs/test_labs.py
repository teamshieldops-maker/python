"""pytest version of the lab checks:  pytest -q"""
import hashlib

import lab1_threads
import lab2_multiprocessing
import lab3_subprocess
import lab4_sockets


def test_threads_probe_all():
    out = lab1_threads.scan([f"h{i}" for i in range(8)])
    assert len(out) == 8 and out["h0"] == "h0:open"


def test_multiprocessing_cracks():
    secret = "s3cr3t-42"
    target = hashlib.sha256(secret.encode()).hexdigest()
    candidates = [f"g{i}" for i in range(5000)] + [secret]
    assert lab2_multiprocessing.crack(target, candidates) == secret


def test_subprocess_metachars_inert():
    assert lab3_subprocess.run_echo("a; rm -rf /") == "a; rm -rf /"


def test_subprocess_real_process():
    assert lab3_subprocess.python_version().lower().startswith("python")


def test_sockets_roundtrip():
    port = lab4_sockets.start_echo_server()
    assert lab4_sockets.echo_client(port, "hi") == "HI"
