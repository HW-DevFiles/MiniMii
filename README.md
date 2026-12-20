# MiniMii
MiniMii - a small illustrated desktop companion for macOS

## Website

The Next.js App Router + TypeScript website lives in `web/`, with React and Motion.
Use Node.js 22.13+ (or a newer supported LTS) and npm:

```sh
cd web
npm ci
npm run dev
```

Open http://localhost:3000. The landing page is `/`; `/dashboard` opens Download.
The other destinations are `/dashboard/characters`, `/dashboard/plugins`, and
`/dashboard/account`. Production: `npm run build`, then `npm start`.

Verification commands (run from `web/`):

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

The implementation follows [MiniMii — Web Design](https://www.figma.com/design/n98YO08SOxYJdrAMwrLzMv),
including its 1440px and 390px layouts, fluid intermediate widths, system font
stack, local character imagery, and six motion patterns. The eight PNGs in
`web/public/characters/` were downloaded from the Figma character asset masters
(nodes 2:51–2:65). No excluded reference photography or bundled Apple fonts are used.

Character and outfit choices are browser previews held in memory for this visit,
including across dashboard navigation. Six featured Cyrus outfit renders and the
three character defaults are available. When a selected Firstmate/Mags outfit
render is unavailable, the preview explicitly keeps that character's default
portrait and explains the limitation; identity accessories are never substituted.
The full 20 outfits plus the original remain a Mac app feature.

The hero is a staged scene with an illustrative poster animation, not a recording
of native app gestures. Motion provides the once-only arrival (1.2s), bounded
attention turn, user-triggered two-tug/carry/landing sequence with pause/replay,
220ms outfit fade, 400ms section reveal, and 120–180ms control feedback. Offscreen
demos pause. Reduced motion uses a still poster, three pickup instructions,
immediate outfit/tab changes and no tracking or press scale. The mobile menu
supports native modal focus containment, Escape, and focus return; tabs support
arrow keys, Home, and End.

### Preview and release boundaries

Download intentionally shows **Release details pending** and a disabled button.
Before enabling it, verify a signed release, version, requirements, release URL,
release notes, and setup guidance. Browser state never detects installation or
confirms a Mac change. Plugins and Account are explicitly labeled design previews:
no authentication, billing, plugin installation, connectivity, or account data
service exists. Profile fields and service actions are disabled. Search and tabs
only explore local concepts. Launch policies/support information must be supplied
before services launch; `/information` describes the current preview boundary.

This work does not change `app/`, publish a release, deploy the website, or merge.
