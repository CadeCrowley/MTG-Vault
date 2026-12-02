# Security Policy

## Supported Versions

MTG Vault is currently in early public beta.

| Version | Support status |
| ------- | -------------- |
| 0.8.1   | Current beta   |
| < 0.8.1 | Unsupported    |

Security fixes will generally target the latest available release.

## Reporting a Vulnerability

Please do not report security vulnerabilities through public
GitHub issues or discussions.

Submit a private vulnerability report at:

https://github.com/CadeCrowley/MTG-Vault/security/advisories/new

Include:

- Affected MTG Vault version.
- Operating system and browser.
- Description of the vulnerability.
- Steps to reproduce.
- Potential security impact.
- Suggested mitigation, if available.

Do not include passwords, authentication tokens, personal
collection data or private database backups.

## Security Considerations

- MTG Vault is intended to run locally.
- The Node.js server should remain bound to localhost.
- Do not expose the server directly to the public internet.
- Keep Node.js and your browser updated.
- Create backups before updating the application.
- Only import files from trusted sources.

## Disclosure

Please allow the maintainer a reasonable opportunity to
investigate and address the vulnerability before public disclosure.

MTG Vault is maintained on a voluntary basis.
Response times cannot be guaranteed.

## Current Status

A comprehensive independent security audit has not yet
been completed.
