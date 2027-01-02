<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/jetstream89-banner.svg">
    <img src="./assets/readme/jetstream89-banner-animated.svg" width="100%" alt="Jetstream89 banner: an FM dial tuned to 89, an ON AIR lamp, stereo level meters and a jet contrail across a late-night sky">
  </picture>
</p>

<h1 align="center">📻 Jetstream89</h1>
<p align="center"><strong>Turn Up. Take Flight.</strong></p>
<p align="center">A bilingual, human-curated online rock-radio universe hosted by <strong>Jack Rodríguez</strong> and <strong>Kevin Cusnir</strong>.</p>

<p align="center">
  <a href="https://liriothteltanion.github.io/Jetstream89/">Live GitHub Pages site</a> ·
  <a href="schedule.html">Schedule</a> ·
  <a href="crew.html">Flight Crew</a> ·
  <a href="studio.html">Station Studio</a>
</p>

<div align="center">

[![CI](https://img.shields.io/github/actions/workflow/status/LiriothTeltanion/Jetstream89/pages.yml?branch=main&label=CI&logo=githubactions&logoColor=white)](https://github.com/LiriothTeltanion/Jetstream89/actions/workflows/pages.yml)
[![Live](https://img.shields.io/badge/live-open%20the%20station-0e7490?logo=googlechrome&logoColor=white)](https://liriothteltanion.github.io/Jetstream89/)
[![Version](https://img.shields.io/github/package-json/v/LiriothTeltanion/Jetstream89?label=version&logo=npm&color=2563eb)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-475569?logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Repository size](https://img.shields.io/github/repo-size/LiriothTeltanion/Jetstream89?label=repo%20size&logo=github&color=7c3aed)](https://github.com/LiriothTeltanion/Jetstream89)
[![Last commit](https://img.shields.io/github/last-commit/LiriothTeltanion/Jetstream89?logo=git&logoColor=white&color=ea580c)](https://github.com/LiriothTeltanion/Jetstream89/commits/main)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN%20%C2%B7%20ES-be185d?logo=googletranslate&logoColor=white)

</div>

## At a glance

| | |
|---|---|
| **What it is** | A website for an online rock station, with a program guide, music stories and playlists in English and Spanish. |
| **Try it** | [Open the station](https://liriothteltanion.github.io/Jetstream89/) |
| **My part** | Design, code, both languages and the tests. I host the station with Jack Rodríguez. |
| **Built with** | HTML, CSS and JavaScript without a framework, Web Audio, and a small Express server for local previews. |
| **Checks** | 18 automated tests, plus HTML, link and script checks before each deployment. |
| **Limits** | This is a prototype. It plays Spotify embeds and has no live broadcast yet. |

## See it in action

<a href="https://liriothteltanion.github.io/Jetstream89/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/station-demo-still.jpg">
    <img src="docs/media/station-demo.gif" width="100%" alt="Ten-second tour of Jetstream89: choosing a playlist lane, filtering music routes, the local request form and the switch to Spanish">
  </picture>
</a>

Recorded on the live site on 27 December 2026.

## 📸 Screenshots

| Listening Desk · Desktop | Listening Desk · Phone |
|---|---|
| <img src="docs/screenshots/listening-desk-desktop.jpg" width="560" alt="Jetstream89 listening desk with a studio microphone, a warm orange headline and three Spotify playlist choices" /> | <img src="docs/screenshots/listening-desk-mobile.jpg" width="220" alt="Spanish Jetstream89 home on a phone with navigation, playlist and discovery links" /> |

### Inside the station · 2.0.0

The [program guide](https://liriothteltanion.github.io/Jetstream89/schedule.html) lets you filter the proposed lineup. [Station Studio](https://liriothteltanion.github.io/Jetstream89/studio.html) shows the language options, local preferences and demo stream status.

| Program guide · desktop | Station Studio · phone |
| --- | --- |
| <img src="docs/screenshots/2026-12-21/program-guide-desktop.jpg" width="560" alt="Schedule preview with a weekday picker, station time, local time switch and genre filters"> | <img src="docs/screenshots/2026-12-21/studio-mobile.jpg" width="220" alt="Station Studio on a phone showing version 2.0.0, English and Spanish, local storage and demo mode"> |

Captured on GitHub Pages on 21 December 2026. The schedule contains editorial plans, and the player identifies the stream as disconnected.

**Earlier station front page**

| Desktop | Phone |
|---|---|
| <img src="docs/screenshots/station-frontpage-desktop.jpg" width="560" alt="Jetstream89's late-night radio studio cover, with visible Spotify and station-ident links" /> | <img src="docs/screenshots/station-frontpage-mobile.jpg" width="220" alt="The Spanish Jetstream89 home on a 390-pixel phone with quick navigation and two listening links" /> |

**Earlier Flight Crew interface**

| Desktop | Phone |
|---|---|
| <img src="docs/screenshots/jetstream89-desktop.jpg" width="560" alt="Jetstream89 home on desktop in Spanish: sidebar with station routes, the JETSTREAM89 wordmark, the Turn up, take flight tagline and the play button over a neon circuit-board background" /> | <img src="docs/screenshots/jetstream89-mobile.jpg" width="220" alt="Jetstream89 home on a 375 pixel phone screen: the full wordmark, tagline, description and stacked play, Spotify and schedule buttons fit the screen" /> |

## ✈️ What Jetstream89 is

Jetstream89 combines a Spotify/TIDAL-inspired interface with the identity of an independent online station centered on:

- 80s and 90s rock
- hard rock and classic rock
- heavy metal and progressive metal
- progressive rock
- glam / hair metal
- power ballads and late-night music
- alternative, electronic, industrial, hip-hop and new discoveries
- music history, production, technology and listening education

The current release is a **static, GitHub Pages-compatible prototype**. It provides legal Spotify playback through official embeds and a truthful demo player. It does **not** yet transmit a synchronized Jetstream89 live stream.

## 🚀 Flight Crew v2

### Listening Desk

<p align="center"><sub>Refined mechanical illustration, V2.</sub></p>
<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/chapters/v2/listen-still.svg">
    <img src="assets/readme/chapters/v2/listen.svg" width="100%" alt="A stylized playlist selector and a dial labeled 89, the brand code, not an FM frequency. Refined dimensional V2 with a mechanical teaching animation; concept illustration.">
  </picture>
</p>
<p align="center"><sub>Earlier V1 study, preserved.</sub></p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/chapters/listen-still.svg">
    <img src="assets/readme/chapters/listen.svg" width="100%" alt="A stylized playlist selector and a dial labeled 89, the brand code, not an FM frequency.">
  </picture>
</p>

The first screen leads to a playlist or a discovery route. The Listening Room loads a [Spotify Embed](https://developer.spotify.com/documentation/embeds) only when asked. Direct links work without JavaScript. The Guide gives station and visitor times, including Jerusalem daylight-saving changes, and marks shows as editorial plans. The original studio art and four local Merch Lab images are illustrations for this prototype. Favorites and reversible merch interest use browser storage.

The presentation of planned shows by day and station time follows an established radio convention. [KEXP schedule](https://www.kexp.org/schedule/)

Run `npm test` for local preference and schedule conversion checks. After `npm ci`, the same command also starts the local preview server and checks that it serves only public pages and assets (never `server.js`, lockfiles or repository metadata, even through `../` paths). The GitHub Pages validation job also checks the JavaScript and static links.

Version 2 expands the original cockpit into a more complete station universe:

- EN/ES interface layer with browser-local language preference
- new radar-style winged-microphone `89` emblem
- original neon flightdeck SVG artwork
- richer home experience inspired by premium music platforms
- dedicated profiles for Jack Rodríguez and Kevin Cusnir
- original browser-synth station identifiers using Web Audio
- concept-only Merch Lab for shirts, caps, mugs, hoodies and collectibles
- Station Studio for contrast, density, motion and privacy preferences
- explicit integration-readiness panel and project version history
- upgraded Schedule, Rock Stories and Rock Atlas pages
- enhanced PWA manifest shortcuts
- stronger CI checks for JavaScript, required files, HTML, internal links and brand consistency

## 🧭 Pages

<p align="center"><sub>Refined mechanical illustration, V2.</sub></p>
<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/chapters/v2/schedule-still.svg">
    <img src="assets/readme/chapters/v2/schedule.svg" width="100%" alt="Two illustrative clock faces with a connection between station and visitor time, showing the timezone conversion idea. Refined dimensional V2 with a mechanical teaching animation; concept illustration.">
  </picture>
</p>
<p align="center"><sub>Earlier V1 study, preserved.</sub></p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/chapters/schedule-still.svg">
    <img src="assets/readme/chapters/schedule.svg" width="100%" alt="Two illustrative clock faces with a connection between station and visitor time, showing the timezone conversion idea.">
  </picture>
</p>

| Page | Purpose |
|---|---|
| `index.html` | Main cockpit, routes, Spotify playback, original ident, host preview, taste engine, voting, requests and merch preview |
| `schedule.html` | Daily programming spine, signature shows, station timezone and host routes |
| `stories.html` | Rights-safe editorial concepts for history, production, scenes, albums and listening guides |
| `atlas.html` | Genre relationships, historical eras, comparative listening and educational missions |
| `crew.html` | Jack Rodríguez and Kevin Cusnir profiles, public links and signature-show concepts |
| `merch.html` | Transparent merchandise design prototype with browser-local interest saving; no checkout or payment |
| `studio.html` | Local interface settings, privacy notes, integration readiness and version timeline |
| `404.html` | Branded signal-lost page |

## 🎙️ Hosts

### Jack Rodríguez

Classic-rock and community host. The public Spotify profile at `rodrijack36` is linked as an editorial starting point; playlist visibility still depends on Spotify privacy settings.

### Kevin Cusnir

Host, product designer and developer. Kevin connects rock, metal, progressive music, music technology, data visualization, bilingual UX and the Nova Music Lab direction.

No unconfirmed social accounts, biographies or performance metrics are invented.

## 🎧 Music playback and rights

The site uses **official Spotify embeds**. Jetstream89 does not download, extract, record or rebroadcast Spotify audio.

The browser-synth station ident is generated locally through the Web Audio API and contains no third-party recording. It begins only after user interaction.

To connect a real linear radio stream, configure `CONFIG.streamUrl` in `assets/app.js` with a legally operated HTTPS Icecast, AzuraCast or compatible stream URL:

```js
const CONFIG = Object.freeze({
  streamUrl: "https://your-licensed-stream.example/radio.mp3",
  stationTimeZone: "Asia/Jerusalem"
});
```

A production station also needs confirmed music licenses, authorized recordings, moderation rules, privacy documentation and operational monitoring.

## 🔐 Privacy and honesty

<p align="center"><sub>Refined mechanical illustration, V2.</sub></p>
<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/chapters/v2/privacy-still.svg">
    <img src="assets/readme/chapters/v2/privacy.svg" width="100%" alt="The browser and local-storage cylinder are joined by a short arrow; no remote service appears. Refined dimensional V2 with a mechanical teaching animation; concept illustration.">
  </picture>
</p>
<p align="center"><sub>Earlier V1 study, preserved.</sub></p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/readme/chapters/privacy-still.svg">
    <img src="assets/readme/chapters/privacy.svg" width="100%" alt="The browser and local-storage cylinder are joined by a short arrow; no remote service appears.">
  </picture>
</p>

Browser-only prototypes use `localStorage` for:

- language and display preferences
- taste-profile selections
- demo Top 7 vote
- request drafts
- concept-merch interest

The current static site does not create accounts or send these values to a Jetstream89 backend.

The site does not claim:

- a terrestrial FM frequency
- a real listener count
- a synchronized live transmission
- working payments or inventory
- licensed artist photography or album art
- public voting results

`89` is the station brand code, not a terrestrial-frequency claim.

## 🗂️ Structure

```text
Jetstream89/
├── .github/workflows/pages.yml
├── assets/
│   ├── app.js
│   ├── v2.js
│   ├── styles.css
│   ├── v2.css
│   ├── logo.svg
│   └── hero-flightdeck.svg
├── 404.html
├── atlas.html
├── crew.html
├── index.html
├── manifest.webmanifest
├── merch.html
├── schedule.html
├── stories.html
├── studio.html
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## 💻 Run it locally

```bash
npm ci
npm start
npm test
```

## 🧪 Quality workflow

`.github/workflows/pages.yml` runs on pull requests, pushes to `main` and manual dispatches.

Validation includes:

- `node --check assets/app.js`
- `node --check assets/v2.js`
- required-file verification
- HTML parsing
- relative internal-link checks
- prevention of accidental legacy `Jetstream99` branding

Deployment runs only after validation and only outside pull-request events.

These checks do not replace full browser, accessibility, performance or cross-device testing.

## 🚀 GitHub Pages

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Merge changes into `main`.
4. Confirm that both validation and deployment finish successfully in **Actions**.

Expected project URL:

```text
https://liriothteltanion.github.io/Jetstream89/
```

## What I learned

- Station time needs two special cases a year: one hour that does not exist and one that happens twice. The tests cover both.
- A preview server should publish a short list of files. The tests try to read private files through `../` paths and expect a refusal.
- Loading the Spotify player only when a visitor asks keeps it out of the first page load.

## 🛣️ Roadmap

### Next public prototype improvements

- [ ] Complete translation coverage for every editorial paragraph and form label
- [ ] Add automated accessibility checks and browser tests
- [ ] Add a service worker and offline shell without caching music streams
- [x] Add rights-safe screenshots and social preview assets (visible gallery above; 1200 × 630 Open Graph image in `assets/social/`)

### Future full-stack station

- [ ] Connect a licensed Jetstream89 stream
- [ ] Add AzuraCast or Icecast Now Playing metadata
- [ ] Add PostgreSQL-backed schedules, requests and integration logs
- [ ] Add authenticated roles for owner, administrator, curator, host and moderator
- [ ] Add a bilingual content-management system
- [ ] Add moderated dedications and anti-spam controls
- [ ] Add real merchandise only after suppliers, pricing, payments, tax and fulfillment are configured
- [ ] Prepare Hebrew RTL as a later localization layer

## 👥 Credits

- **Hosts and editorial direction:** Jack Rodríguez & Kevin Cusnir
- **Product, visual identity and development:** Kevin Cusnir
- **Creative signature:** Lirioth Teltanion

Built with AI-assisted tooling; I reviewed, tested and can explain every change.

## 📄 License

Software in this repository is released under the [MIT License](LICENSE). Music, artist identities, platform brands, trademarks and third-party content remain subject to their respective rights.

**Previous project artwork**

<img src="assets/hero-flightdeck.svg" alt="Jetstream89 neon flightdeck" width="920">

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/kc-lt-signature-v3b-on-dark.svg">
    <img src="./assets/readme/kc-lt-signature-v3b-on-light.svg" width="160" alt="Kevin Cusnir / Lirioth Teltanion signature">
  </picture>
</p>
