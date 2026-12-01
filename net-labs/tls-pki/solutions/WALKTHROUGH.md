# Walkthrough — Build the Chain of Trust (spoilers)

## make_ca
Generate an RSA key and build a **self-signed** cert: subject == issuer, a long
validity window, and the extension `BasicConstraints(ca=True)` so it's allowed
to sign other certs. Sign it with its own key.

## issue_cert
Generate a fresh key for the server. Build a cert whose **subject** is
`CN=hostname`, whose **issuer** is the CA's subject, add
`SubjectAlternativeName([DNSName(hostname)])` (modern clients check SAN, not CN),
and **sign it with the CA's private key**. That signature is what makes clients
trust it — the CA vouches for the server.

## verify_chain — the three checks a client makes
1. **Signature:** `ca_cert.public_key().verify(cert.signature,
   cert.tbs_certificate_bytes, PKCS1v15(), cert.signature_hash_algorithm)`.
   If it raises, the CA did not sign this cert → reject (this is how the
   untrusted-CA cert fails).
2. **Validity window:** `not_valid_before <= utcnow() <= not_valid_after`
   (the expired cert fails here).
3. **Identity:** the requested hostname must be in the cert's SAN DNS names
   (or CN) — otherwise you'd accept a valid cert for the *wrong* site (the
   wrong-hostname case).

All three must pass. Skip any one and you have a classic TLS bug: no signature
check = trust anyone; no expiry check = accept revoked/old certs; no hostname
check = accept `evil.com`'s valid cert for `bank.com`.

## Part 2 — why the handshake proves it
The grader serialises your cert+key to PEM, runs a real `ssl` server, and a
client builds its trust store from **your CA** (`create_default_context(cafile=...)`)
with `check_hostname=True` and `server_hostname="lab.local"`. The TLS library
performs exactly the three checks above against your chain. It only hands back
the flag if your CA→cert chain genuinely verifies — real end-to-end PKI.
