# 💥 Breaking Weak Crypto — two classic breaks

Strong primitives, used wrong, are no protection. You'll perform two real
attacks, each recovering a flag — then you'll understand exactly why the fixes
(unique nonces, AEAD) matter.

Difficulty: **🟠 advanced.** Prereqs (do these lessons first — Python Quest →
*Secure Python Coding*): **"XOR & the Two-Time Pad"** and **"Why ECB Leaks
(use AEAD)"**. This lab is where you weaponise them.

```bash
pip install -r ../../requirements.txt     # cryptography
cd labs/crypto-break
python grade.py            # runs your break.py, checks both recovered flags
```

## What you break — implement in `break.py`
| Stage | Weakness | Attack |
|-------|----------|--------|
| 1 | Stream cipher **reused its keystream** | XOR the two ciphertexts (key cancels), recover the second message from a known first |
| 2 | **AES-ECB** appends a secret to your input | Byte-at-a-time decryption using ECB block-equality — recover the secret one byte per block |

Goal: **2/2 flags.** Stuck? `solutions/break.py` and
[`solutions/WALKTHROUGH.md`](./solutions/WALKTHROUGH.md).

## The fix (why these never happen with good crypto)
Use **AEAD** (AES-GCM) with a **unique nonce per message**: no keystream reuse,
no ECB block leakage, and tampering is detected. Never roll your own.
