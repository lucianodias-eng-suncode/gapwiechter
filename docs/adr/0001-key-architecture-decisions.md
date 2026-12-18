# ADR 0001: Key architecture decisions

- Status: Accepted
- Date: 18 December 2026
- Scope: records decisions that are already present in the code, the tests and the CI of this repository on this date. It does not propose anything new.

## Context

A readiness self-assessment (EU AI Act, DORA, NIS2, GDPR) handles information that teams hesitate to type into an online service. It must work without sending data anywhere.

## Decisions

1. **Static files only, no server and no Node.js.** `public/` is served as is (Cloudflare Pages). `tools/build.py` and `tools/serve.py` are Python. No analytics, no cookies, no third-party requests (`test_loads_without_errors_or_third_party_requests`).
2. **Standalone Tailwind CLI with a verified binary.** `tools/build.py` downloads Tailwind 3.4.17 for the current platform and checks its SHA-256 against a table in the script before running it. The CSS is built from the sources.
3. **Self-hosted Alpine.js, CSP build, with a strict policy.** `public/_headers` sets a Content Security Policy with `default-src 'none'`, Trusted Types (`require-trusted-types-for 'script'`), no `unsafe-inline` and no `unsafe-eval`, plus HSTS and related headers. `tests/test_static.py` enforces the policy and the absence of inline code.
4. **Pure rules in `public/engine.js`, UI in `public/app.js`.** The engine is tested directly and through a browser.
5. **Deterministic score.** `100 x sum(weight x value) / sum(weight)`, with Yes 1, Partial 0.5, No and unanswered 0, and N/A removed. Weights and thresholds are design choices, not taken from any law.
6. **Report integrity by SHA-256.** An exported report can be reloaded only if its checksum verifies. The checksum detects changes and is not a signature. Answers are stored in the browser only on request, and tampered storage is ignored.
7. **Offline-first with a content-hashed cache.** `sw.js` precaches the shell. `tools/build.py` stamps the cache name with a hash of `public/`, and old caches are deleted on activation. CI fails if the committed build does not match the sources.
8. **Test matrix.** Linux, macOS and Windows with Chromium and WebKit. Firefox and physical devices are not tested.
9. **Release by CI.** After green CI on a push, the `download` job archives `HEAD` as `gapwiechter.zip` and attests its build provenance.

## Consequences

- A short supply chain and no data leaving the device.
- It is not legal advice, an audit or a certification.
