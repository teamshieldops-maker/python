"""
🔓 PASSWORD CRACKING — ✏️ PRACTICE FILE

You exfiltrated `dump.txt` (hashed credentials in several schemes) and a
`wordlist.txt`. Crack every account, then use the admin's recovered password to
open `vault.enc` and read the flag. This is a multi-stage attack — direct
wordlist hits, a salted hash, and two passwords that only fall to RULE-BASED
mutation (leetspeak / capitalisation / appended years & symbols).

    python grade.py              # cracks via YOUR code, scores each account + the flag

IMPLEMENT the three functions marked TODO:
  • mutations(word)      – the rule engine (this is the hard, important part)
  • crack_all(...)       – the cracking loop over the dump
  • recover_flag(pw)     – derive the key from the admin password, decrypt vault.enc

Provided for you: dump parsing, per-scheme hashing, and the KDF.
Stuck? solutions/crack.py + solutions/WALKTHROUGH.md.
"""
import os
import base64
import hashlib

from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from cryptography.fernet import Fernet

VAULT_SALT = b"vault-static-salt"


def _data(name):
    """Find a lab data file whether run from labs/crack/ or its solutions/."""
    here = os.path.dirname(os.path.abspath(__file__))
    for cand in (os.path.join(here, name), os.path.join(here, "..", name)):
        if os.path.exists(cand):
            return cand
    return os.path.join(here, name)


# ---- provided helpers -------------------------------------------------------
def parse_dump(path=None):
    """Return a list of {user, scheme, salt, hash} from dump.txt."""
    path = path or _data("dump.txt")
    out = []
    for line in open(path):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = line.split(":")
        if parts[1] == "sha256salt":
            out.append({"user": parts[0], "scheme": parts[1], "salt": parts[2], "hash": parts[3]})
        else:
            out.append({"user": parts[0], "scheme": parts[1], "salt": None, "hash": parts[2]})
    return out


def load_wordlist(path=None):
    path = path or _data("wordlist.txt")
    return [w.strip() for w in open(path) if w.strip()]


def hash_candidate(scheme, salt, candidate):
    """Hash a candidate the same way the dump did, for comparison."""
    if scheme == "md5":
        return hashlib.md5(candidate.encode()).hexdigest()
    if scheme == "sha256":
        return hashlib.sha256(candidate.encode()).hexdigest()
    if scheme == "sha256salt":
        return hashlib.sha256((salt + candidate).encode()).hexdigest()
    raise ValueError(scheme)


def derive_key(password):
    """PBKDF2 the vault key from a password (matches how vault.enc was made)."""
    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=VAULT_SALT, iterations=200_000)
    return base64.urlsafe_b64encode(kdf.derive(password.encode()))


# ---- YOU IMPLEMENT ----------------------------------------------------------
def mutations(word):
    """Yield password candidates derived from `word` by common cracking rules.

    At minimum cover what real wordlist rules do, enough to crack:
      "Summer2024!"  (capitalise "summer" + append "2024!")
      "M4st3r!"      (leetspeak "master" -> capitalise -> append "!")
    Suggested building blocks to combine:
      - the word as-is, and capitalised (word.capitalize())
      - a leetspeak version (a->4, e->3, i->1, o->0, s->5) and its capitalised form
      - append each suffix in: "", "1", "12", "123", "2023", "2024", "!", "2024!"
    Yield every combination.
    """
    # TODO: implement the rule engine (yield each candidate string)
    raise NotImplementedError("mutations")


def crack_all(entries, words):
    """Return {user: plaintext} for every entry you can crack.

    For each entry, try every word AND every mutation(word); hash it with that
    entry's scheme/salt (use hash_candidate) and compare to entry['hash'].
    """
    # TODO: loop entries x (words + mutations); return the recovered plaintexts
    raise NotImplementedError("crack_all")


def recover_flag(admin_password):
    """Derive the key from the admin password and decrypt vault.enc -> FLAG{...}."""
    # TODO: key = derive_key(admin_password); token = open(_data("vault.enc"),'rb').read()
    #       return Fernet(key).decrypt(token).decode()
    raise NotImplementedError("recover_flag")


if __name__ == "__main__":
    entries = parse_dump()
    words = load_wordlist()
    cracked = crack_all(entries, words)
    print("cracked:", cracked)
    if "admin" in cracked:
        print("flag:", recover_flag(cracked["admin"]))
