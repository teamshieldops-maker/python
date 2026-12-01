"""Reference solution — password cracking with a rule engine."""
import os
import base64
import hashlib

from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from cryptography.fernet import Fernet

VAULT_SALT = b"vault-static-salt"

_LEET = str.maketrans({"a": "4", "e": "3", "i": "1", "o": "0", "s": "5"})
_SUFFIXES = ["", "1", "12", "123", "2023", "2024", "!", "2024!"]


def _data(name):
    """Find a lab data file whether run from labs/crack/ or its solutions/."""
    here = os.path.dirname(os.path.abspath(__file__))
    for cand in (os.path.join(here, name), os.path.join(here, "..", name)):
        if os.path.exists(cand):
            return cand
    return os.path.join(here, name)


def parse_dump(path=None):
    path = path or _data("dump.txt")
    out = []
    for line in open(path):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        p = line.split(":")
        if p[1] == "sha256salt":
            out.append({"user": p[0], "scheme": p[1], "salt": p[2], "hash": p[3]})
        else:
            out.append({"user": p[0], "scheme": p[1], "salt": None, "hash": p[2]})
    return out


def load_wordlist(path=None):
    path = path or _data("wordlist.txt")
    return [w.strip() for w in open(path) if w.strip()]


def hash_candidate(scheme, salt, candidate):
    if scheme == "md5":
        return hashlib.md5(candidate.encode()).hexdigest()
    if scheme == "sha256":
        return hashlib.sha256(candidate.encode()).hexdigest()
    if scheme == "sha256salt":
        return hashlib.sha256((salt + candidate).encode()).hexdigest()
    raise ValueError(scheme)


def derive_key(password):
    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=VAULT_SALT, iterations=200_000)
    return base64.urlsafe_b64encode(kdf.derive(password.encode()))


def mutations(word):
    bases = {word, word.capitalize(),
             word.translate(_LEET), word.translate(_LEET).capitalize()}
    for base in bases:
        for suf in _SUFFIXES:
            yield base + suf


def crack_all(entries, words):
    cracked = {}
    for e in entries:
        for w in words:
            found = None
            for cand in [w, *mutations(w)]:
                if hash_candidate(e["scheme"], e["salt"], cand) == e["hash"]:
                    found = cand
                    break
            if found is not None:
                cracked[e["user"]] = found
                break
    return cracked


def recover_flag(admin_password):
    key = derive_key(admin_password)
    token = open(_data("vault.enc"), "rb").read()
    return Fernet(key).decrypt(token).decode()


if __name__ == "__main__":
    entries = parse_dump()
    words = load_wordlist()
    cracked = crack_all(entries, words)
    print("cracked:", cracked)
    print("flag:", recover_flag(cracked["admin"]))
