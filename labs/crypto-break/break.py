"""
💥 BREAKING WEAK CRYPTO — ✏️ PRACTICE FILE

Two classic breaks, each recovering a FLAG{...}:

  1. recover_two_time_pad()  — a stream cipher reused its keystream for two
     messages. With one known plaintext, recover the other (which holds the flag).
  2. break_ecb(oracle)       — an AES-ECB oracle appends a secret to your input.
     Recover the secret ONE BYTE AT A TIME using ECB's block-equality weakness.

    python grade.py            # runs YOUR breaks and checks both flags

Prereqs (Python Quest → Secure Python Coding): "XOR & the Two-Time Pad" and
"Why ECB Leaks (use AEAD)". Stuck? solutions/break.py + solutions/WALKTHROUGH.md.
"""
import re
import challenges

FLAG_RE = re.compile(r"FLAG\{[^}]+\}")


def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))


def recover_two_time_pad():
    """Return the FLAG hidden in the second message.

    c1, c2 were made with the SAME keystream. xor(c1,c2) == xor(m1,m2), so with
    the known m1 you can recover m2 = xor(xor(c1,c2), m1). The flag is in m2.
    """
    c1 = bytes.fromhex(challenges.C1_HEX)
    c2 = bytes.fromhex(challenges.C2_HEX)
    m1 = challenges.M1_KNOWN
    # TODO: recover m2, then return the FLAG{...} string inside it
    raise NotImplementedError("recover_two_time_pad")


def break_ecb(oracle):
    """Recover the appended secret from an ECB oracle, one byte at a time.

    Blocks are 16 bytes. The idea:
      • Learn the secret length: grow your input until the ciphertext jumps a block.
      • For each secret byte, send a prefix of 'A's so exactly one unknown byte
        falls at the end of a block, capture that target block, then brute-force
        the final byte by trying oracle(prefix + known + guess) for guess in 0..255
        and matching the same block.
    Return the recovered secret as a str (it contains the FLAG).
    """
    bs = 16
    # TODO: implement byte-at-a-time ECB decryption; return the recovered secret
    raise NotImplementedError("break_ecb")


if __name__ == "__main__":
    print("stage1:", recover_two_time_pad())
    print("stage2:", break_ecb(challenges.ecb_oracle))
