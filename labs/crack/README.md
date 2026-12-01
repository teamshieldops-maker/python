# 🔓 Password Cracking Room — "The Dump"  (attack → defend)

You've got a leaked credential dump and a wordlist. **Crack every account**,
then use the admin's recovered password to **decrypt `vault.enc` and read the
flag**. Finally, switch to defence and build storage that *resists* the same
attack.

Difficulty: **🟡 intermediate → 🟠 advanced** (the rule engine is the real work).
Reinforces: Python Quest crypto/hashing + *Secure Python Coding*.

```bash
pip install -r ../../requirements.txt
cd labs/crack
python grade.py            # ATTACK — runs your crack.py, scores accounts + flag
python grade.py defend     # DEFEND — grades your store.py
```

## Phase 1 — ATTACK
Edit **`crack.py`** and implement three functions:
1. `mutations(word)` — a rule engine (leetspeak, capitalisation, appended
   years/symbols). This is what turns a 22-word list into thousands of guesses.
2. `crack_all(entries, words)` — loop each dump entry against every word *and*
   its mutations, hashing with the entry's own scheme/salt.
3. `recover_flag(admin_password)` — PBKDF2-derive the vault key and decrypt.

The dump mixes schemes on purpose:

| Account | Scheme | Falls to |
|---------|--------|----------|
| alice | unsalted MD5 | direct wordlist hit |
| bob | unsalted SHA-256 | direct wordlist hit |
| carol | **salted** SHA-256 | wordlist + the per-user salt |
| dave | SHA-256 | **rule:** capitalise + append `2024!` |
| admin | SHA-256 | **rule:** leetspeak + capitalise + `!` |

Goal: **5/5 accounts + the vault flag.**

## Phase 2 — DEFEND
Create **`store.py`** with `hash_password(pw)` and `verify_password(pw, record)`
that salt and stretch (scrypt/PBKDF2), so the wordlist attack above fails and
two hashes of the same password differ. `python grade.py defend` checks it.
Reference: `solutions/store.py`.

Walkthrough (spoilers): [`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).
