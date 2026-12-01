"""
Grader for the TLS & PKI room.

    python grade.py

Part 1 checks your verify_chain() against a good cert and three bad ones
(wrong host, expired, signed by an untrusted CA). Part 2 uses your make_ca() and
issue_cert() to run a REAL TLS server and connects a client that verifies
against your CA — succeed and it reads the flag over TLS.
"""
import os
import ssl
import sys
import socket
import hashlib
import tempfile
import threading
import importlib.util

from cryptography.hazmat.primitives import serialization

HERE = os.path.dirname(os.path.abspath(__file__))
FLAG = "FLAG{pk1_ch41n_0f_trust}"
FLAG_SHA = "b8f4e315a6f4d174697eabe1f09b16f2cf8843171a1df727c21153c6c491da97"


def _load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _pem_cert(cert):
    return cert.public_bytes(serialization.Encoding.PEM)


def _pem_key(key):
    return key.private_bytes(serialization.Encoding.PEM,
                             serialization.PrivateFormat.TraditionalOpenSSL,
                             serialization.NoEncryption())


def _write(tmp, name, data):
    p = os.path.join(tmp, name)
    with open(p, "wb") as f:
        f.write(data)
    return p


def part1_verify(learner, ref):
    print("\n== Part 1: certificate validation (verify_chain) ==")
    ca_key, ca_cert = ref.make_ca()
    _, good = ref.issue_cert(ca_key, ca_cert, "lab.local")
    _, expired = ref.issue_cert(ca_key, ca_cert, "lab.local", valid_days=1, backdate_days=10)
    other_key, other_ca = ref.make_ca("Evil CA")
    _, untrusted = ref.issue_cert(other_key, other_ca, "lab.local")
    cases = [
        ("accepts a valid cert", lambda: learner.verify_chain(good, ca_cert, "lab.local") is True),
        ("rejects wrong hostname", lambda: learner.verify_chain(good, ca_cert, "evil.local") is False),
        ("rejects an expired cert", lambda: learner.verify_chain(expired, ca_cert, "lab.local") is False),
        ("rejects an untrusted-CA cert", lambda: learner.verify_chain(untrusted, ca_cert, "lab.local") is False),
    ]
    ok = 0
    for name, fn in cases:
        try:
            good_res = fn()
        except NotImplementedError:
            print("  ⏳ TODO — implement verify_chain()"); return 0
        except Exception as e:
            good_res = False; print(f"  (error: {e!r})")
        print(f"  {'✅' if good_res else '❌'} {name}")
        ok += bool(good_res)
    return ok == len(cases)


def part2_tls(learner):
    print("\n== Part 2: real TLS handshake with YOUR CA/cert ==")
    try:
        ca_key, ca_cert = learner.make_ca()
        srv_key, srv_cert = learner.issue_cert(ca_key, ca_cert, "lab.local")
    except NotImplementedError:
        print("  ⏳ TODO — implement make_ca() and issue_cert()"); return False
    tmp = tempfile.mkdtemp()
    cert_pem = _write(tmp, "srv.crt", _pem_cert(srv_cert))
    key_pem = _write(tmp, "srv.key", _pem_key(srv_key))
    ca_pem = _write(tmp, "ca.crt", _pem_cert(ca_cert))

    srv = socket.socket(); srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", 0)); srv.listen(1)
    port = srv.getsockname()[1]
    sctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    sctx.load_cert_chain(cert_pem, key_pem)

    def serve():
        try:
            raw, _ = srv.accept()
            with sctx.wrap_socket(raw, server_side=True) as tls:
                tls.sendall(FLAG.encode())
        except Exception:
            pass
    threading.Thread(target=serve, daemon=True).start()

    try:
        cctx = ssl.create_default_context(cafile=ca_pem)
        with socket.create_connection(("127.0.0.1", port), timeout=4) as raw:
            with cctx.wrap_socket(raw, server_hostname="lab.local") as tls:
                got = tls.recv(128).decode()
        ok = hashlib.sha256(got.strip().encode()).hexdigest() == FLAG_SHA
        print(f"  {'✅' if ok else '❌'} handshake + verification: {got.strip() if ok else '(failed)'}")
        return ok
    except Exception as e:
        print(f"  ❌ TLS failed to verify your chain: {e}")
        return False
    finally:
        srv.close()


def main():
    learner = _load(os.path.join(HERE, "pki.py"), "pki")
    ref = _load(os.path.join(HERE, "solutions", "pki.py"), "refpki")
    p1 = part1_verify(learner, ref)
    p2 = part2_tls(learner)
    score = int(bool(p1)) + int(bool(p2))
    print(f"\n{'='*48}\nParts passed: {score}/2")
    print("🏁 You built a working chain of trust and used it for real TLS." if score == 2
          else "Finish the ⏳ TODO functions in pki.py, then re-run.")
    return 0 if score == 2 else 1


if __name__ == "__main__":
    sys.exit(main())
