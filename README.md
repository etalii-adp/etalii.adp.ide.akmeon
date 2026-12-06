# etalii.adp.ide.akmeon

[![Build](https://github.com/etalii-adp/etalii.adp.ide.akmeon/actions/workflows/build.yml/badge.svg?branch=develop)](https://github.com/etalii-adp/etalii.adp.ide.akmeon/actions/workflows/build.yml?query=branch%3Adevelop)

Akmeon, the documentation of ADP's tools and languages at akmeon.net. ADP, A Different Perspective, is a range of specialized tools: diagrams, designers and editors, highly tuned for specific tasks, including (constructive technology) assessment, collaboration between humans and agents, and bringing clarity to textual data.

The site is published at <https://akmeon.net/>. It is a static site built with [Astro](https://astro.build) and its documentation theme [Starlight](https://starlight.astro.build).

## Running the site locally

You need Node.js 24 or later.

```sh
npm ci                                  # install the exact dependencies from package-lock.json
npx playwright install chromium         # once, for the page checks
npm run dev                             # http://localhost:4321/ while editing
npm run build                           # the site into dist/
npm run check                           # internal links, then accessibility, phone-width, no-script and privacy checks over every page
npm run preview                         # serve dist/ at http://localhost:4321/
```

`npm run build` and `npm run check` are the whole verification a change needs before its pull request; CI runs the same two commands, with the page checks of `npm run check` split over three runners.

## Publishing

Nothing is published from here, and nothing by hand. Every pull request into `develop` and every push to it runs the `Build` workflow (`.github/workflows/build.yml`), which builds the site once, checks it and publishes nothing; its `complete` job is the one result that says every check passed. For a pull request those checks include the page checks of `.github/workflows/page-checks.yml`: every page in a browser, over four shards, and the DISL and DID references built from their fixture. `develop` has a ruleset that requires `complete` and `refresh-checks`, so a pull request with auto-merge enabled merges by itself, with a merge commit, as soon as both pass.

The site is published at akmeon.net by [etalii.adp.ide.akmeon.site](https://github.com/etalii-adp/etalii.adp.ide.akmeon.site), which builds `develop` of this repository within 15 minutes of a change. Until 6 December 2026 this site was `etalii.adp.site` and published at `etalii.net/adp/` (etalii.adp spec 104); etalii.adp.site now publishes etalii.net from this repository's build: the principles page of ADP at `/adp/`, a redirect from every former address to its page here, and the schemas at their former addresses.

The workflows run in the Playwright container image of the version `package-lock.json` pins (`mcr.microsoft.com/playwright:v<version>-noble`), so a Playwright upgrade bumps that image tag in `build.yml` and `page-checks.yml` in the same change.

## How work is done here

Every change starts as a specification, using GitHub Spec Kit with the SpecKit Companion extension in [etalii.adp](https://github.com/etalii-adp/etalii.adp), where this repository's features are kept under [`specs/etalii.adp.site/`](https://github.com/etalii-adp/etalii.adp/tree/develop/specs/etalii.adp.site). See `CLAUDE.md`.
