# Walkthrough — Breaking Weak Crypto (spoilers)

## Stage 1 — two-time pad
Both ciphertexts used the same keystream `ks`:
```
c1 = m1 ^ ks
c2 = m2 ^ ks
c1 ^ c2 = m1 ^ m2        # ks cancels
```
You're given `m1` (a known/guessed plaintext of the same length). So:
```
m2 = (c1 ^ c2) ^ m1
```
Decode `m2` and the flag is sitting in it. Real-world echoes: WEP, reused
AES-CTR/GCM nonces, the Venona decrypts. **Fix: never reuse a keystream/nonce.**

## Stage 2 — byte-at-a-time ECB
The oracle returns `AES-ECB(your_data || SECRET)`. ECB maps identical 16-byte
blocks to identical ciphertext blocks, so you can leak the secret one byte at a
time:

1. **Block size** is 16 (you could confirm it by watching output length jump).
2. **Secret length:** grow your input one byte at a time; when the ciphertext
   gains a whole block, `secret_len = base_len - bytes_added`.
3. **For each secret byte:** send `A`*(15 - len(known) % 16) so exactly one
   unknown secret byte lands at the end of the current block. Capture that
   ciphertext block (the *target*). Then try `oracle(prefix + known + b)` for
   every byte `b` 0–255 and compare the same block; the `b` that matches is the
   next secret byte. Append and repeat.

You recover the secret (the flag) without ever knowing the key. **Fix: use an
authenticated mode (AES-GCM) with a unique nonce — ECB should never appear.**
