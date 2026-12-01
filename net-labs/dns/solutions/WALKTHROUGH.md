# Walkthrough — Who Do You Trust? (spoilers)

## Detect the poisoned domain
Walk every DNS *response* (`qr==1` with an answer record) and map
`domain -> {answer IPs}`. A healthy lookup has one IP per name. Here
`bank.example.com` resolves to BOTH `93.184.216.34` (the real resolver,
`10.0.0.53`) and `6.6.6.6`. Two answers for one name = poisoning.

## Identify the rogue answer
You trust `10.0.0.53`. Among the conflicting answers, the one whose **source IP
isn't the resolver** (`10.6.6.6`) is the injected forgery — its answer `6.6.6.6`
is where the attacker wants the victim to connect.

## Why this works (and how to stop it)
Classic DNS is unauthenticated UDP: whoever's answer the client accepts first
(matching port + txid) wins, so an off-path attacker races the resolver or a rogue
on-net server just answers. Defences:
- **DNSSEC** — records are cryptographically signed; a forgery fails validation.
- **DoH / DoT** — the query/response travels over TLS to a known resolver, so a
  rogue server can't inject answers.
- **Randomised source port + transaction ID** — makes blind off-path poisoning
  statistically infeasible.
