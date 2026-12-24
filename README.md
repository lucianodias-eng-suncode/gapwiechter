# Gapwiechter

**Documents, English · Português · Français (manual also in Lëtzebuergesch):** [Project brief](gapwiechter-dec-2026.pdf) · [User manual](docs/gapwiechter-manual-dec-2026.pdf) · [Quick guide](docs/gapwiechter-quick-guide-dec-2026.pdf)

**Self-assessment for EU AI Act, DORA, NIS2 and GDPR readiness that runs entirely in the browser: weighted score, action plan and a tamper-evident report. Static PWA, 7 languages.**

[![CI](https://github.com/lucianodias-eng-suncode/gapwiechter/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucianodias-eng-suncode/gapwiechter/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) ![PWA](https://img.shields.io/badge/PWA-installable%2C%20offline-5a0fc8) ![languages](https://img.shields.io/badge/languages-7-informational) ![Node.js](https://img.shields.io/badge/Node.js-not%20used-lightgrey)

**Live:** https://gapwiechter.pages.dev/ · **Zip:** https://github.com/lucianodias-eng-suncode/gapwiechter/releases/latest/download/gapwiechter.zip

Verify the zip was built by this repository's CI: `gh attestation verify gapwiechter.zip -R lucianodias-eng-suncode/gapwiechter`

> Quick guide: [Markdown](docs/gapwiechter-quick-guide.md)

**User guide:** [English](docs/USER-GUIDE.md)

## Overview

Small and mid-size teams do not know which obligations apply to them or where their gaps are, and hesitate to type that information into an online service.

Pick your scope, answer the controls that apply, get a weighted score, a prioritised action plan and a report whose changes can be detected with SHA-256.

Filter the controls by framework, follow a progress bar, export a report with titles in the chosen language (plus English), and reload a verified report to continue later. Unsaved answers are flagged before the tab closes. The SHA-256 checksum detects changes but is not a signature.

## Architecture and stack

```mermaid
flowchart LR
  U["Browser"] --> UI["public/index.html + app.js"]
  UI --> E["public/engine.js (pure rules)"]
  U --> SW["sw.js offline cache"]
```

Static files only: HTML, Alpine.js (CSP build, self-hosted), Tailwind CSS built by the standalone binary. No Node.js, no server code, no analytics.

## Run and verify locally

```bash
git clone https://github.com/lucianodias-eng-suncode/gapwiechter && cd gapwiechter
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .
```

On Linux also run `python3 -m playwright install-deps chromium`. On Windows use `py` instead of `python3`. No account or API key is needed. Python 3.11 or newer.

| Claim | Evidence |
|---|---|
| A verified report can be resumed, a tampered one cannot | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_a_verified_report_can_be_resumed` |
| Exported titles follow the chosen language | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_export_titles_follow_the_chosen_language` |
| Scoring is deterministic | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_scoring_rules` |
| Scope filters the controls | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_scope_filters_the_controls` |
| Exported report detects changes | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_answering_builds_the_plan_and_the_report_verifies` |
| Answers stored only on request | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_answers_are_stored_only_on_request` |
| Tampered storage is ignored | [`tests/test_gapwiechter.py`](tests/test_gapwiechter.py): `test_tampered_storage_is_ignored` |
| No third-party requests, clean console | `tests/common_browser.py`: `test_loads_without_errors_or_third_party_requests` |
| Strict CSP, no inline code | `tests/test_static.py`: `test_csp_is_strict`, `test_no_inline_script_or_style` |

## Security and privacy

- Strict Content Security Policy with Trusted Types, HSTS, no third-party requests, no cookies, no server-side code, no analytics (headers in `public/_headers`, checked by `tests/test_static.py`).
- Answers are stored only on request, and tampered storage is ignored.
- Vulnerability reports: see [SECURITY.md](SECURITY.md) and `public/.well-known/security.txt`.
- The release zip is attested by CI; see the verification command above.

## Quality

**Re-run the test yourself** (Google PageSpeed Insights, live site, current result): [mobile](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fgapwiechter.pages.dev%2F&form_factor=mobile) · [desktop](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fgapwiechter.pages.dev%2F&form_factor=desktop)

**Live site result** (Google PageSpeed Insights, mobile, 18 December 2026, 16:54 Brasília time): Performance 100 · Accessibility 100 · Best practices 100 · SEO 100. Desktop (same report, 18 December 2026, 17:05 Brasília time): Performance 100 · Accessibility 100 · Best practices 100 · SEO 100.

Local lab run (Lighthouse 12.8.2) on 18 December 2026 against a local copy of `public/` served with gzip and long cache lifetimes (no CDN; Lighthouse default throttling):

| Preset | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS | Full report |
|---|---|---|---|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 | 1.5 s | 110 ms | 0 | [HTML](docs/quality/lighthouse-mobile-dec-2026.html) · [JSON](docs/quality/lighthouse-mobile-dec-2026.json) |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 | [HTML](docs/quality/lighthouse-desktop-dec-2026.html) · [JSON](docs/quality/lighthouse-desktop-dec-2026.json) |

Scores vary between runs and differ from the live site, so the reports are dated evidence, not a guarantee; the re-test links above give a current figure. Method and commands: [docs/quality/README.md](docs/quality/README.md). The reports live in `docs/`, outside `public/`, so they are not published with the site.

## Supported platforms

CI: Linux, macOS and Windows with Chromium and WebKit, plus phone emulation (Pixel on Chromium, iPhone on WebKit). Emulation is not a real device: physical iPhone, iPad and Android devices have not been tested. Firefox is not tested. Offline behaviour is tested on Chromium.

## Limits

It is not legal advice, an audit or a certification. Weights and thresholds are design choices, not taken from any law. Dates must be checked against the official texts. Luxembourgish and other translations have not been reviewed by native speakers.

## Publish on Cloudflare Pages

Connect this repository, leave the build command empty and set the output directory to `public`. Security headers come from `public/_headers`. Any static host works if it sends the same headers over HTTPS.

## Next steps

- Test on physical iPhone, iPad and Android devices (only emulation is covered today).
- Have native speakers review the Luxembourgish and other translations.
- Re-check control dates against the official texts.

## Project documentation

- [Architecture decisions](docs/adr/0001-key-architecture-decisions.md)
- [Contributing](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md)
- [Quality reports (Lighthouse)](docs/quality/README.md)
- [Security policy](SECURITY.md)

## Purpose, privacy and contact

A free technology and educational project for the public benefit, open to dialogue and amicable resolution. See [LEGAL.md](LEGAL.md) and [SECURITY.md](SECURITY.md). Contact: contact@digitalprojects.dev

MIT License, (c) 2026 L.G.D. / SUN CODE .dev Solutions.
