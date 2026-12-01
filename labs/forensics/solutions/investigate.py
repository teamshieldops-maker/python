"""Reference solution — log forensics."""
import os
import re
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))


def _read(name):
    for cand in (os.path.join(HERE, name), os.path.join(HERE, "..", name)):
        if os.path.exists(cand):
            return open(cand).read().splitlines()
    return []


def load_auth():
    return _read("auth.log")


def load_access():
    return _read("access.log")


def find_bruteforcer(auth_lines):
    ips = Counter()
    for line in auth_lines:
        m = re.search(r"Failed password for (?:invalid user )?\S+ from (\S+)", line)
        if m:
            ips[m.group(1)] += 1
    return ips.most_common(1)[0][0] if ips else None


def find_compromised_account(auth_lines):
    attacker = find_bruteforcer(auth_lines)
    for line in auth_lines:
        m = re.search(r"Accepted password for (\S+) from (\S+)", line)
        if m and m.group(2) == attacker:
            return m.group(1)
    return None


def find_exfil_path(access_lines):
    best_path, best_size = None, -1
    for line in access_lines:
        m = re.search(r'"\S+ (\S+) HTTP/[\d.]+" \d+ (\d+)', line)
        if m:
            size = int(m.group(2))
            if size > best_size:
                best_size, best_path = size, m.group(1)
    return best_path


if __name__ == "__main__":
    auth, access = load_auth(), load_access()
    print("bruteforcer:", find_bruteforcer(auth))
    print("compromised:", find_compromised_account(auth))
    print("exfil path :", find_exfil_path(access))
