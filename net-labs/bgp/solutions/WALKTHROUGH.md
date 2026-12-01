# Walkthrough — Whose Route Is It? (spoilers)

## rpki_state (RFC 6811, simplified)
For an announced `(prefix, origin)`:
1. Find **covering ROAs** — ROAs whose prefix contains the announced prefix
   (`net.subnet_of(roa_net)`).
2. **No covering ROA → `unknown`** (most of the Internet is still unsigned).
3. A covering ROA with `asn == origin` **and** announced length ≤ `maxLength`
   → `valid`.
4. Otherwise (covered, but wrong origin or too specific) → `invalid`.

Use `ipaddress.ip_network` and `subnet_of` to test containment and `.prefixlen`
for length.

## The results
- `203.0.113.0/24` by **AS64500** → valid (matches its ROA).
- `198.51.100.0/24` by **AS64501** → valid (longer AS-path, still a legit origin).
- `203.0.113.0/24` by **AS64666** → **invalid** — a ROA covers the prefix but
  authorizes only AS64500. That's the hijack.
- `192.0.2.0/24` by AS64502 → unknown (no ROA exists).

## Why it matters
Origin validation catches the classic hijack (a wrong AS originating your
prefix) and sub-prefix hijacks (a more-specific announcement beyond `maxLength`).
Networks deploy RPKI + ROV (Route Origin Validation) to drop `invalid` routes —
exactly what you just implemented. (Path-validation, BGPsec, is the harder,
less-deployed next step.)
