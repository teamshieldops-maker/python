"""
🕵 LOG FORENSICS — ✏️ PRACTICE FILE

An attacker brute-forced SSH, got in, and exfiltrated data. Reconstruct the
intrusion from two logs and answer three questions — real incident triage.

  1. find_bruteforcer(auth)          -> the IP with the most failed SSH logins
  2. find_compromised_account(auth)  -> the account that attacker then logged into
  3. find_exfil_path(access)         -> the URL path of the big data exfiltration

    python grade.py            # runs YOUR analysis against the logs, scores each

Prereqs (Python Quest): "Regex on Logs" (w8), Log Analytics / Counter (w11),
Incident Response (w16). Files: auth.log, access.log.
Stuck? solutions/investigate.py + solutions/WALKTHROUGH.md.
"""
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
    """Return the source IP with the most 'Failed password ... from <IP>' lines."""
    # TODO: regex each failed-password line for the IP, Counter them, return the top IP
    raise NotImplementedError("find_bruteforcer")


def find_compromised_account(auth_lines):
    """Return the username in the 'Accepted password for <user> from <bruteforcer>' line
    (the account the attacker's IP successfully logged into after the brute force)."""
    # TODO: find the brute-forcer IP, then the Accepted-password line from that IP
    raise NotImplementedError("find_compromised_account")


def find_exfil_path(access_lines):
    """Return the request path with the largest response size (the exfiltration)."""
    # TODO: parse each access line for "<method> <path> HTTP", status, and byte size;
    #       return the path of the largest response
    raise NotImplementedError("find_exfil_path")


if __name__ == "__main__":
    auth, access = load_auth(), load_access()
    print("bruteforcer:", find_bruteforcer(auth))
    print("compromised:", find_compromised_account(auth))
    print("exfil path :", find_exfil_path(access))
