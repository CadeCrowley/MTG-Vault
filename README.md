# MTG Vault

A local-first Magic: The Gathering collection manager, visual card gallery, deck builder and manual solo playtesting tool for desktop browsers.

**Status:** v0.8.1 · early preview · German user interface. Developed iteratively with substantial ChatGPT-generated code and user-directed requirements and testing. Community feedback and code review are welcome.

## Features

- CSS 3D card tilt, foil simulation, enlarged card inspection and card backs.
- ManaBox CSV and TXT imports; multiple collections, nested boxes and two-page binders.
- Search, type/subtype filters, sorting, grouping, optional infinite scrolling and bulk inventory edits, moves and deletion.
- Deck building, commander selection, type and mana statistics, and optional inventory updates during deck import.
- Manual goldfishing with drag-and-drop zones, attachments, counters, library search, shuffling and undo.
- Scryfall catalog download and disk cache; localized card data when available.
- Cardmarket and TCGplayer reference prices via Scryfall, converted to EUR using ECB exchange rates; mean and source range.
- Browser-local IndexedDB storage and JSON backup/restore.

## Screenshots

The following screenshots show the German desktop interface and example usage from the development builds. Some screenshots may display an earlier version label.

### Collection gallery

![Collection gallery with inventory, filters and reference prices](screenshots/collection-gallery.webp)

### Card inspector

![CSS 3D card inspector with localized metadata and reference prices](screenshots/card-inspector.webp)

### Two-page binder

![Two-page binder with individual card slots](screenshots/binder-view.webp)

### Storage box

![Storage box with numbered card slots](screenshots/box-view.webp)

### Deck builder

![Deck overview with commander selection, card types and mana curve](screenshots/deck-builder.webp)

### Goldfishing

![Active solo playtest showing tapped cards, attached cards, counters and game zones](screenshots/goldfishing-play.webp)

### Library search

![Library search with card selection, target zone and shuffle controls](screenshots/goldfishing-search.webp)

Card imagery and game materials shown in these screenshots belong to their respective rights holders. See [NOTICE.md](NOTICE.md).

## Getting started (Windows)

1. Install a currently supported [Node.js LTS](https://nodejs.org/en/download) release.
2. Download and extract the release archive or clone the repository.
3. Run `Start-Vault.cmd` (or `node start.cjs` in the project directory).
4. Open <http://127.0.0.1:8765/> in a recent Edge or Chrome browser.
5. Import a ManaBox CSV export or a TXT list using **Sammlung importieren**.
6. Click **Kartendaten laden**. The first catalog download can be several hundred MB. Subsequent requests reuse the local catalog. Card images still require internet access.

No npm dependencies, account or cloud storage service are required. Stop the local server with Ctrl+C. Keep the same browser profile and URL to access your stored collection. Export a JSON backup before upgrades or destructive operations.

## Known limitations

- German interface; a wider UI localization is not implemented.
- 3D and foil effects are CSS simulations, not a full physical renderer.
- Goldfishing is manual; there is no rules engine or deck-legality checker.
- Some localized card data or imagery may not exist in Scryfall; fallback images may differ from physical copies.
- Prices are estimates, not live offers or condition/language-specific valuations. Low/high describe the available source reference prices.
- Catalog and image requests use the internet; offline image storage is not implemented.
- Earlier tests used simulated API and storage responses. A comprehensive native Windows, live-network, security and persistence review is still needed.

## Data and privacy

Collection and deck state is kept in the browser's IndexedDB. The local server binds to loopback and stores the Scryfall catalog and exchange-rate cache under `%LOCALAPPDATA%/MTG-Vault/catalog` on Windows. External network services include Scryfall and the European Central Bank. Do not publish personal backups, collection exports, logs or cached catalogs. Use a synthetic example when reporting bugs.

## Project files

- `MTG-Vault.html` — application UI, CSS and client logic
- `start.cjs` — local Node.js HTTP server and catalog cache
- `Start-Vault.cmd` — Windows launcher
- `README.txt` — German usage notes and version history
- `NOTICE.md` — third-party rights and credits

## Contributing

Open an issue with the version, browser, operating system, steps to reproduce, expected and actual result. Remove personal collection information from screenshots and logs. Contributions and refactoring suggestions are welcome under the MIT License.

## License and credits

See [NOTICE.md](NOTICE.md). The application source code is licensed under the [MIT License](LICENSE). No license to third-party card art, rules text, logos, card data or price feeds is granted by a software license.

## Project Links

- [Download MTG Vault](https://github.com/CadeCrowley/MTG-Vault/releases)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [Report a Bug](https://github.com/CadeCrowley/MTG-Vault/issues/new/choose)
- [Community Discussions](https://github.com/CadeCrowley/MTG-Vault/discussions)

## Community Standards

- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)
- [Accessibility Statement](ACCESSIBILITY.md)
