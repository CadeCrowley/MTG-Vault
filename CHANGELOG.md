# Changelog

Notable changes to MTG Vault will be documented in this file.

## [Unreleased]

### Planned

- Internationalization
- Stability and performance improvements
- Automated testing
- Community-driven improvements

## [0.9.1] - 2026-12-05

### Stability, Internationalization and Visual Polish

This public beta includes the cumulative improvements developed
since v0.8.1, including v0.9.0 RC1.

### Added

- German and English user interface selection
- Dark, Light and wine-red themes
- Persistent theme preferences
- Collapsible and responsive navigation
- Automated Node.js regression tests
- Browser smoke tests
- Structured backup validation
- Improved storage failure handling
- Reduced-motion support

### Improved

- Collection workspace and card gallery
- Card inspector and visual hierarchy
- Binder and storage box visualization
- Deck building and mana curve presentation
- Goldfishing interface
- Large-collection inventory matching
- Search and sorting performance
- Error reporting and recovery
- Keyboard focus states
- Documentation and screenshots

### Security

- Loopback Host and Origin validation
- Content Security Policy
- HTTP route allowlisting
- Security response headers
- Bounded catalog downloads and imports
- Improved protection against invalid backup data

### Upgrade from v0.8.1

1. Export a JSON backup of your collection.
2. Stop the existing MTG Vault server.
3. Download and extract the complete v0.9.1 package.
4. Run Start-Vault.cmd.
5. Open http://127.0.0.1:8765/ in your browser.

The existing IndexedDB schema remains compatible.
Use the same browser profile and local URL to access existing data.
Test the upgrade with a separate browser profile first.

No additional npm runtime dependencies are required.

### Known limitations

- Some untranslated interface strings remain.
- Goldfishing remains a manual playtesting tool.
- Market prices are reference estimates.
- Internet access is required for card imagery and catalog updates.
- Independent security and accessibility audits remain pending.

### Development and AI disclosure

MTG Vault is a personal learning project developed extensively
with AI assistance using ChatGPT.

The maintainer directs requirements, design decisions, testing,
development iterations and GitHub release management.

### License

MIT License for the application source code.

MTG Vault is unofficial fan content and is not affiliated with
or endorsed by Wizards of the Coast.

## [0.8.1] - 2026-12-02

### First Public Beta

- Individual and bulk card property editing
- Language, condition, edition and collector number editing
- Nonfoil, foil and etched finish management
- Partial quantity editing
- Nested collection storage
- Virtual two-page binders
- CSS 3D card gallery and inspector
- CSV and TXT imports
- Commander deck building
- Deck statistics
- Drag-and-drop goldfishing
- Attachments and custom counters
- Library search and shuffling
- Optional infinite scrolling
- Consolidated market reference prices
- Automatic Scryfall catalog management
- JSON backup and restore

### Known Limitations

- German user interface
- Manual playtesting without an automated rules engine
- Internet required for card images and catalog updates
- Reference prices are estimates
- Comprehensive security and compatibility testing pending

[0.8.1]: https://github.com/CadeCrowley/MTG-Vault/releases/tag/v0.8.1
