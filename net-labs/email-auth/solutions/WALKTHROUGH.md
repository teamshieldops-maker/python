# Walkthrough — Stop the Spoofed CEO (spoilers)

## SPF — who may send
The domain publishes `v=spf1 ip4:198.51.100.0/24 ip4:203.0.113.5 -all`. Parse the
`ip4:` tokens into networks/addresses and test the sending IP. The legit message
comes from `198.51.100.25` (inside the /24) → **pass**. The forgery comes from
`6.6.6.6` → not listed, `-all` means hard-fail → **fail**.

## DKIM — was it really signed by the domain
The sender signs selected headers with its private key; the public key is in DNS.
Rebuild the exact signed string (`from/to/subject/date`, lowercased), base64-decode
the signature, and `public_key.verify(sig, data, PKCS1v15(), SHA256())`. The
forgery changed the Subject to "wire transfer" after signing, so the recomputed
data no longer matches the signature → verify raises → **False**.

## DMARC — the decision
DMARC passes if **SPF passes and is aligned**, OR **DKIM passes and is aligned**
(aligned = the authenticating domain matches the visible From domain). The legit
message passes both; the forgery fails both → **fail**, so it's quarantined/rejected
and you never trust its "wire transfer" instruction.

## Why alignment matters
An attacker can pass SPF/DKIM for *their own* domain (`evil.com`) while spoofing
the From header as `trusted-corp.com`. Alignment is what ties the authenticated
domain back to what the user sees — without it, SPF/DKIM alone don't stop
display-name/header spoofing. That's the whole point of DMARC.
