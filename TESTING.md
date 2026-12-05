# Regression tests

Stop any running local MTG Vault server first (port 8765 is used by the server tests).

## Dependency-free Node tests

In PowerShell, from this folder:

```powershell
node --version
node --check start.cjs
node --check vault-core.js
node --check vault-i18n.js
node --test tests/*.test.cjs
```

These tests cover backup validation, quantity and hierarchy limits, counts, HTTP route allowlisting, Host/Origin validation, method restrictions and security headers. The server test launches the local server and shuts it down after the tests, without launching a browser or contacting the catalog API.

## Optional browser integration tests

Install Python and use an isolated virtual environment; Playwright is a test-only dependency, not a runtime dependency.

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install playwright
.\.venv\Scripts\python.exe -m playwright install chromium
.\.venv\Scripts\python.exe tests/browser-smoke.py
```

The default mode routes an isolated test origin inside the browser; uses real IndexedDB and tests CSP. It does not access your personal browser profile or live card catalog. Where navigation is restricted, a storage-double mode is available, but this cannot substitute for real browser integration:

```powershell
$env:VAULT_MOCK_BROWSER = '1'
.\.venv\Scripts\python.exe tests/browser-smoke.py
Remove-Item Env:VAULT_MOCK_BROWSER
```

Optional `VAULT_SCREENSHOTS` environment variable specifies an output folder for sample screenshots; `CHROMIUM_PATH` specifies an installed executable if needed. Keep screenshots, logs and personal data out of test fixtures. See `V0.9-ACCEPTANCE.md` for test results, limits and outstanding release checks.
