# MTG Vault

A local-first Magic: The Gathering collection manager, visual card gallery, deck builder and manual solo playtesting tool for desktop browsers.

**Status:** v0.9.1 · public beta · German and English UI (some translation gaps remain). Developed iteratively with substantial ChatGPT-generated code and user-directed requirements and testing. Community feedback and code review are welcome.

## Features

- Dark, Light and wine-red themes with persistent local preference, responsive navigation and reduced-motion support.
- Improved backup validation, storage failure handling, local server hardening and regression tests.

- CSS 3D card tilt, foil simulation, enlarged card inspection and card backs.
- ManaBox CSV and TXT imports; multiple collections, nested boxes and two-page binders.
- Search, type/subtype filters, sorting, grouping, optional infinite scrolling and bulk inventory edits, moves and deletion.
- Deck building, commander selection, type and mana statistics, and optional inventory updates during deck import.
- Manual goldfishing with drag-and-drop zones, attachments, counters, library search, shuffling and undo.
- Scryfall catalog download and disk cache; localized card data when available.
- Cardmarket and TCGplayer reference prices via Scryfall, converted to EUR using ECB exchange rates; mean and source range.
- Browser-local IndexedDB storage and JSON backup/restore.

## Screenshots

Actual v0.9.1 application screenshots using the bundled demo inventory. Card art and live pricing were not loaded in the isolated test environment.

### Dark
![Dark collection workspace](screenshots/collection-dark.png)

### Light
![Light collection workspace](screenshots/collection-light.png)

### Red
![Wine-red collection workspace](screenshots/collection-red.png)

### Other views
- [Card inspector (Red)](screenshots/inspector-red.png)
- [Binder (Red)](screenshots/binder-red.png)
- [Deck builder (Light)](screenshots/deck-light.png)
- [Goldfishing (Light)](screenshots/goldfishing-light.png)
- [Compact layout (Red)](screenshots/collection-red-compact.png)

See [NOTICE.md](NOTICE.md) for third-party notices.

## Getting started (Windows)

1. Install a currently supported [Node.js LTS](https://nodejs.org/en/download) release.
2. Download and extract the release archive or clone the repository.
3. Run `Start-Vault.cmd` (or `node start.cjs` in the project directory).
4. Open <http://127.0.0.1:8765/> in a recent Edge or Chrome browser.
5. Import a ManaBox CSV export or a TXT list using **Sammlung importieren**.
6. Click **Kartendaten laden**. The first catalog download can be several hundred MB. Subsequent requests reuse the local catalog. Card images still require internet access.

No npm dependencies, account or cloud storage service are required. Stop the local server with Ctrl+C. Keep the same browser profile and URL to access your stored collection. Export a JSON backup before upgrades or destructive operations.

## Known limitations

- German and English UI; some dynamic messages and untranslated strings remain.
- 3D and foil effects are CSS simulations, not a full physical renderer.
- Goldfishing is manual; there is no rules engine or deck-legality checker.
- Some localized card data or imagery may not exist in Scryfall; fallback images may differ from physical copies.
- Prices are estimates, not live offers or condition/language-specific valuations. Low/high describe the available source reference prices.
- Catalog and image requests use the internet; offline image storage is not implemented.
- The maintainer reported successful local RC1 acceptance. The new theme update was tested with isolated Chromium and simulated IndexedDB; native Windows and live-network testing of v0.9.1 remain pending. No comprehensive independent security or accessibility audit has been completed.

## Data and privacy

Collection and deck state is kept in the browser's IndexedDB. The local server binds to loopback and stores the Scryfall catalog and exchange-rate cache under `%LOCALAPPDATA%/MTG-Vault/catalog` on Windows. External network services include Scryfall and the European Central Bank. Do not publish personal backups, collection exports, logs or cached catalogs. Use a synthetic example when reporting bugs.

## Project files

- `MTG-Vault.html` — application UI, CSS and client logic
- `vault-core.js` - validation and shared helpers
- `vault-i18n.js` - German/English interface translation
- `tests/` - regression tests; see [TESTING.md](TESTING.md)
- `start.cjs` — local Node.js HTTP server and catalog cache
- `Start-Vault.cmd` — Windows launcher
- `README.txt` — German usage notes and version history
- `NOTICE.md` — third-party rights and credits

## Contributing

Open an issue with the version, browser, operating system, steps to reproduce, expected and actual result. Remove personal collection information from screenshots and logs. Contributions and refactoring suggestions are welcome under the MIT License.

## License and credits

See [NOTICE.md](NOTICE.md). Application source code is licensed under the [MIT License](LICENSE). No license to third-party card art, rules text, logos, card data or price feeds is granted by a software license.

## Upgrade and verification

Export a JSON backup before changing versions. Use the full application package when upgrading from v0.8.1. Test v0.9.1 in a separate browser profile before using your real collection. Theme preferences are stored locally, separately from the inventory. See [V0.9.1-CHANGES.md](V0.9.1-CHANGES.md).

## Project links

- [GitHub repository](https://github.com/CadeCrowley/MTG-Vault)
- [Releases](https://github.com/CadeCrowley/MTG-Vault/releases)
- [Roadmap](https://github.com/CadeCrowley/MTG-Vault/blob/main/ROADMAP.md)
- [Issues](https://github.com/CadeCrowley/MTG-Vault/issues)
- [Discussions](https://github.com/CadeCrowley/MTG-Vault/discussions)


## Community Standards

- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)
- [Accessibility Statement](ACCESSIBILITY.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Regression Testing](TESTING.md)