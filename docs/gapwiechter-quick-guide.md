# Gapwiechter (Web App / Cloudflare Pages)

## English

Practical, didactic summary with direct analogies and the essential commands to run it.

**Gapwiechter (Web App / Cloudflare Pages)**

Web app to find gaps and shortfalls.

Quick analogy: Puzzle detective.

Live site: https://gapwiechter.pages.dev
Repository: https://github.com/lucianodias-eng-suncode/gapwiechter

### What it does / Purpose

The name suggests "gap guardian" (Gap + Wächter/Wiechter). It is a web app hosted on Cloudflare Pages for self-assessing readiness with the EU AI Act, DORA, NIS2 and GDPR: you pick your scope, answer the controls that apply, and get a weighted score, a prioritised action plan and a report whose changes can be detected with SHA-256. It runs entirely in the browser, so it helps you find the gaps before a failure becomes a problem, and nothing is uploaded.

### Simple analogy

It is like a detective with a giant magnifying glass looking at a puzzle on the table. He whistles the moment he sees a piece missing in the middle, or two pieces that do not fit together properly.

### How to run / Where and commands

- **Where:** In the browser (already live at https://gapwiechter.pages.dev) or locally for development. Static files only: Node.js is not needed.
- **Commands:**

```bash
git clone https://github.com/lucianodias-eng-suncode/gapwiechter
cd gapwiechter
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # run the tests
python3 tools/serve.py 8080                  # open the app locally (http://localhost:8080)
# Publishing is automatic on every push to main (Cloudflare Pages is connected to GitHub).
# Manual publish, only if you do not use the automatic Git deploy:
npx wrangler pages deploy public
```
