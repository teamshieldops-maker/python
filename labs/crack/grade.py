"""
Grader for the Password Cracking room.

    python grade.py            # ATTACK: run YOUR crack.py, score each account + the flag
    python grade.py defend     # DEFEND: implement crack-resistant storage in store.py

ATTACK goal: crack all 5 accounts and decrypt the vault flag.
DEFEND goal: write hash_password()/verify_password() in store.py that salt +
stretch, so the same wordlist attack can't recover the password.
"""
import os
import sys
import hashlib
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))

EXPECTED = {
    "alice": "a941a4c4fd0c01cddef61b8be963bf4c1e2b0811c037ce3f1835fddf6ef6c223",
    "bob":   "a9c43be948c5cabd56ef2bacffb77cdaa5eec49dd5eb0cc4129cf3eda5f0e74c",
    "carol": "000c285457fc971f862a79b786476c78812c8897063c6fa9c045f579a3b2d63f",
    "dave":  "323725e8eff4df0a4974d6ea8c73017aa6467d94e09382745b7a988cec0fba0a",
    "admin": "85491c6886bdb282cfa462a5d30e3c5c22ac2ecec7574991588e61b2f92c3de5",
}
FLAG_SHA = "5dc3581af7690f98e0d3ef9636fbc2767aad15fd108984e0c2cd1c85545aaf4e"


def _load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _sha(s):
    return hashlib.sha256(s.encode()).hexdigest()


def attack():
    c = _load(os.path.join(HERE, "crack.py"), "crack")
    entries = c.parse_dump()
    words = c.load_wordlist()
    try:
        cracked = c.crack_all(entries, words)
    except NotImplementedError as e:
        print(f"⏳ TODO — implement {e} (and the functions it needs) in crack.py")
        return 1
    got = 0
    for user, want in EXPECTED.items():
        pw = cracked.get(user)
        if pw and _sha(pw) == want:
            print(f"  ✅ {user:6s} cracked -> {pw}")
            got += 1
        else:
            print(f"  ❌ {user:6s} not cracked")
    flag_ok = False
    if cracked.get("admin") and _sha(cracked["admin"]) == EXPECTED["admin"]:
        try:
            flag = c.recover_flag(cracked["admin"])
            flag_ok = _sha(flag.strip()) == FLAG_SHA
            print(f"\n  {'✅' if flag_ok else '❌'} vault decrypted -> {flag.strip() if flag_ok else '(wrong)'}")
        except NotImplementedError:
            print("\n  ⏳ TODO — implement recover_flag() in crack.py")
    print(f"\n{'='*48}\nAccounts cracked: {got}/{len(EXPECTED)}" + ("  +FLAG 🏁" if flag_ok else ""))
    return 0 if (got == len(EXPECTED) and flag_ok) else 1


def defend():
    path = os.path.join(HERE, "store.py")
    if not os.path.exists(path):
        print("Create store.py with hash_password(pw)->str and verify_password(pw, rec)->bool.")
        print("(Reference: solutions/store.py)")
        return 1
    s = _load(path, "store")
    pw = "monkey"
    r1, r2 = s.hash_password(pw), s.hash_password(pw)
    checks = []
    checks.append(("verify accepts correct password", s.verify_password(pw, r1) is True))
    checks.append(("verify rejects wrong password", s.verify_password("wrong", r1) is False))
    checks.append(("per-password salt (two hashes differ)", r1 != r2))
    # a fast wordlist attack must NOT recover it from the stored record
    leak = any(h in r1 for h in (hashlib.md5(pw.encode()).hexdigest(),
                                 hashlib.sha256(pw.encode()).hexdigest()))
    checks.append(("record is not a bare fast hash of the password", not leak))
    ok = True
    for name, cond in checks:
        print(f"  {'✅' if cond else '❌'} {name}")
        ok = ok and cond
    print(f"\n{'='*48}\n{'🛡  Storage is crack-resistant.' if ok else 'Keep hardening store.py.'}")
    return 0 if ok else 1


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "attack"
    sys.exit(defend() if mode == "defend" else attack())
