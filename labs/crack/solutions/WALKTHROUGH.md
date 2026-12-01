# Walkthrough — The Dump (spoilers)

## The rule engine (`mutations`)
Real cracking isn't "is the password in the list?" — it's "is a *mutation* of a
list word the password?". Build candidates by combining:
- the word and `word.capitalize()`
- a leetspeak map `a4 e3 i1 o0 s5`, and its capitalised form
- a suffix list: `"", "1", "12", "123", "2023", "2024", "!", "2024!"`

That yields `Summer`+`2024!` → **Summer2024!** and leet(`master`)=`m4st3r` →
leet(`master`)=`m45t3r` → capitalise → `M45t3r` + `!` → **M45t3r!**.

## Cracking the dump (`crack_all`)
For each account, hash every candidate with *that account's* scheme:
- `md5` / `sha256`: `hash(candidate)`
- `sha256salt`: `sha256(salt + candidate)` — the salt only stops precomputed
  rainbow tables; a per-guess salted hash is still cracked offline.

alice=`sunshine`, bob=`dragon`, carol=`monkey`, dave=`Summer2024!`, admin=`M45t3r!`.

## The vault (`recover_flag`)
`vault.enc` is a Fernet token whose key is `PBKDF2(admin_password, salt="vault-static-salt", 200k)`.
Derive the key from `M45t3r!` and decrypt → the flag.

## Why the defence works
`store.py` uses **scrypt** with a **random per-password salt**:
- Two hashes of the same password differ (salt) → no rainbow tables, no "crack
  once, match many".
- scrypt is deliberately slow and memory-hard → billions of guesses become
  infeasible, unlike MD5/SHA which a GPU does at billions/sec.
That's exactly why alice/bob (fast, unsalted) fell instantly and a scrypt record
would not.
