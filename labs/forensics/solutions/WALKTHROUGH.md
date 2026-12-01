# Walkthrough — Reconstruct the Intrusion (spoilers)

## 1. The brute-forcer
Count the source IPs on `Failed password ... from <IP>` lines. One IP,
`203.0.113.37`, has ~12 failures against `webadmin` in seconds — that's the
brute force. (A couple of other IPs have 1–2 failures: background noise.)
Regex: `Failed password for (?:invalid user )?\S+ from (\S+)`.

## 2. The compromised account
After the failures, look for `Accepted password for <user> from <IP>` where the
IP equals the brute-forcer. That's `webadmin` logging in from `203.0.113.37` at
09:15:02 — the breach. The very next line (`sudo ... USER=root`) is privilege
escalation to root.

## 3. The exfiltration
In `access.log`, parse each request's path, status, and byte size. The attacker
IP pulls `/backup/db_dump.sql.gz` with a **200** and **104857600** bytes (~100 MB)
— orders of magnitude larger than anything else. That's the data leaving.
Regex: `"\S+ (\S+) HTTP/[\d.]+" \d+ (\d+)`.

## The timeline (what you'd put in the report)
1. 09:12–09:13 — brute force against `webadmin` from `203.0.113.37`.
2. 09:15:02 — successful login as `webadmin` (compromise).
3. 09:15:10 — `sudo` to root (privilege escalation).
4. 09:21 — path-traversal probe (`/../../etc/passwd`, 404).
5. 09:22:40 — 100 MB download of `/backup/db_dump.sql.gz` (exfiltration).

**Containment:** block the IP, disable/reset `webadmin`, rotate DB creds, and
enforce key-based SSH + rate limiting so the brute force can't recur.
