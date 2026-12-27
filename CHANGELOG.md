# Changelog

All notable Jetstream89 changes are recorded here. The project follows a simple semantic-versioning direction while it remains a prototype.

## Unreleased

- Complete the Spanish interface: 264 phrases across seven pages that stayed in English now switch with the language button. `tests/spanish-copy.test.js` fails if a visible phrase has no Spanish.
- Ease the taste radar between profiles, as an earlier design did, and keep it instant when reduced motion is on.
- 2026-12-21 09:27 Asia/Jerusalem · Add [program guide and Studio screenshots](README.md#inside-the-station--200) from the published 2.0.0 interface with the demo state visible.
- Add preview-server contract tests (`tests/server.test.js`): public pages and assets are served with the right content type, while source, lockfiles, workflow files and repository metadata answer with the site's 404 page, including `../` traversal attempts. They skip with a clear reason when `npm ci` has not run.
- Add station-clock round-trip tests (`tests/station-time.test.js`), including the repeated autumn hour on 25 October 2026.
- Ignore `node_modules/` so a local `npm ci` leaves the working tree clean.

## Portfolio link - 2026-12-11

- Add Kevin Cusnir's stable online portfolio to his Flight Crew profile, alongside the existing GitHub and repository links.

## Share previews - 2026-11-12

- Show a 1200 × 630 preview card when a page link is shared in WhatsApp, Telegram, X or LinkedIn (Open Graph and Twitter card tags on all seven public pages).
- Add a 180 × 180 home-screen icon for iPhone and iPad.
- Keep the card source in `docs/social/card.html` and re-render it with `docs/social/render.mjs`.

## Listening Desk - 2026-11-12

- Open the official Spotify player on request, with direct playlist links available without JavaScript.
- Filter six listening routes and keep favorites on the current browser.
- Filter the editorial schedule by station weekday or genre and display it in the visitor's time zone.
- Explore four illustrated product concepts and add or remove browser-local merch interest.

## [2.0.0] - 2026-07-21

### Added

- EN/ES browser-local interface layer
- Flight Crew profiles for Jack Rodríguez and Kevin Cusnir
- original Web Audio station identifiers with explicit user activation
- original neon flightdeck SVG artwork
- radar-style winged-microphone logo with integrated `89`
- Merch Lab concept page with local interest saving and no fake checkout
- Station Studio with contrast, motion, density and privacy controls
- integration-readiness dashboard and public version history
- PWA shortcuts for Schedule, Flight Crew and Station Studio
- richer host, merch and studio sections on the home page

### Changed

- redesigned home page with a premium music-platform-inspired cockpit
- upgraded Schedule, Rock Stories and Rock Atlas navigation and presentation
- expanded README with v2 architecture, rights, privacy and deployment notes
- strengthened GitHub Actions checks for both JavaScript files, required v2 assets, HTML, local links and brand consistency

### Honest limitations

- no synchronized Jetstream89 live stream is connected
- Spotify playback remains inside official embeds
- schedule, votes, requests and merchandise are still prototype data or local interactions
- no backend, accounts, checkout, inventory or payment collection exists
- most editorial paragraphs remain English-first while the shared interface layer supports EN/ES

## [1.1.0] - 2026-07-20

### Added

- Spotify/TIDAL-inspired static cockpit
- persistent demo player
- official Spotify playlist embeds
- Schedule, Rock Stories and Rock Atlas pages
- local Top 7 vote, request drafts and music-taste radar
- GitHub Pages deployment workflow
- custom 404 page and web app manifest

## [1.0.0] - 2026-07-20

### Added

- Jetstream89 project foundation
- `Turn Up. Take Flight.` tagline
- 80s/90s rock, hard rock, heavy metal and progressive editorial direction
- Jack Rodríguez and Kevin Cusnir hosting concept
- MIT software license
