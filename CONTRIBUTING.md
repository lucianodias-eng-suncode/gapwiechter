# Contributing

Thank you for looking at this project. It is small on purpose, so changes are reviewed against the existing tests and the limits written in the README.

## Run the tests locally

Requires Python 3.11 or newer. No account or API key is needed.

```bash
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .
python3 tools/build.py        # run after editing anything in public/
```

On Linux also run `python3 -m playwright install-deps chromium`. On Windows use `py` instead of `python3`. CI runs the tests on Linux, macOS and Windows with Chromium and WebKit, and fails if the committed build in `public/` does not match the sources. Firefox and physical devices are not tested.

## Commits

- One logical change per commit, in English.
- A short imperative subject, no prefixes, as in the history (for example "Add contact address to README").
- Never commit secrets, personal data or generated binaries other than the documented ones.

## Pull requests

- Target `main`. CI must be green on all operating systems.
- Behaviour changes come with a test; a changed limit comes with a README change.
- The app is static files only: no Node.js, no server code, no third-party requests.
- User-visible changes get a line in `CHANGELOG.md`.
- Security issues: do not open a PR or an issue; follow [SECURITY.md](SECURITY.md).
- The maintainer merges with a signed commit, so contributors do not need to sign theirs.

## Conduct

By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Scanner findings that are intentional

The repository can be checked with [ai-native-deploy-guard](https://github.com/lucianodias-eng-suncode/ai-native-deploy-guard). This is a manual check and is not part of this repository's CI.

```bash
git clone https://github.com/lucianodias-eng-suncode/ai-native-deploy-guard
cd ai-native-deploy-guard
python3 -m guard.scanner ../gapwiechter --allow-email contact@digitalprojects.dev
```

Expected result: `BLOCKED: 1 finding(s).` All of them are reviewed and accepted (line numbers as of this commit):

- `[EMAIL_ADDRESS] docs/gapwiechter-manual-fr-en-lb-dec-2026.pdf:76`: not an e-mail address. The scanner reads the compressed PDF stream as text, and a random byte sequence there happens to look like one. A PDF with no NUL byte is not skipped as binary, and `guard:allow` cannot be written inside a PDF.

Any finding other than these should be treated as real and fixed.
