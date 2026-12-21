# Capel Curig Community Centre website

Source for [capelcurigcommunitycentre.co.uk](https://capelcurigcommunitycentre.co.uk): a static, bilingual (English and Welsh) site that directs visitors to the booking pages and the PayPal donation button. It is built with [Astro](https://astro.build) and deployed on Cloudflare Pages. It collects no private data and has no server code.

## Quick start

Requires Node.js 22.12 or newer (`.node-version` pins 22 for Cloudflare).

```sh
npm ci            # install dependencies from the lockfile
npm run dev       # dev server with live reload at http://localhost:4321
npm run build     # static site written to dist/
npm run preview   # serve dist/ at http://localhost:4321 to check the real build
```

## How the site is put together

Every page exists in both languages. English lives at the root and Welsh under `/cy/`:

| Page | English | Welsh |
|---|---|---|
| About us | `/` | `/cy/` |
| Funding | `/funding/` | `/cy/funding/` |
| Facilities | `/facilities/` | `/cy/facilities/` |
| Booking | `/bookings/` | `/cy/bookings/` |
| Location | `/location/` | `/cy/location/` |
| Capel Curig | `/capel/` | `/cy/capel/` |
| AGMs | `/agm/` | `/cy/agm/` |

One route file generates all 14 pages, and one layout supplies everything they share. Only the body of each page is written per language.

```text
.
├── astro.config.mjs        Site URL (used for canonical and hreflang links)
├── package.json            Scripts and the single dependency (astro)
├── package-lock.json       Lockfile; see "Dependencies" below
├── .node-version           Node version used by Cloudflare Pages
├── .gitattributes          Git LFS rules for images
├── public/                 Copied to the site root unchanged
│   ├── _headers            Cloudflare headers: CSP, HSTS, Permissions-Policy
│   └── images/             All images, served at /images/...
└── src/
    ├── pages/
    │   ├── [...path].astro One route; builds every page in both languages
    │   └── 404.astro       Bilingual "page not found"
    ├── layouts/
    │   └── Layout.astro    <html>, <head>, header, menu, footer, copyright year
    ├── components/
    │   ├── SiteHeader.astro  Top links, address block, title banner
    │   ├── SiteMenu.astro    Side menu and language switch
    │   └── DonateButton.astro  PayPal donate button
    ├── content/
    │   ├── en/*.astro      English page bodies, one file per page
    │   └── cy/*.astro      Welsh page bodies, one file per page
    ├── i18n/
    │   ├── ui.ts           Languages, page list, URL paths, menu and header text, address
    │   └── meta.ts         <title> and meta description for each page and language
    └── styles/
        └── site.css        All styling, including the English and Welsh colour themes
```

### What lives where

- **Page text and images:** `src/content/<lang>/<page>.astro`. Each file is plain HTML starting at the page's `<h1>`. The layout wraps it, so it has no `<html>`, `<head>`, menu or footer.
- **Menu labels, header links, address, email:** `src/i18n/ui.ts`.
- **Page titles and descriptions:** `src/i18n/meta.ts`.
- **Colours and layout:** `src/styles/site.css`. The English theme is the default set of CSS variables at the top. The Welsh theme overrides them under `html[lang='cy']`, so the layout rules exist once.
- **Which header image a page uses:** `body[data-page='...']` rules in `site.css`. The layout sets `data-page` from the page key. Pages without a rule use `h1-index.jpg`.
- **PayPal button:** `src/components/DonateButton.astro` (button ID `LU2XDK2588ZAS`).
- **Booking and map embeds:** iframes in `src/content/<lang>/bookings.astro`, `location.astro` and `agm.astro`.

## Editing

### Change page text

Edit the matching file in both `src/content/en/` and `src/content/cy/`. The two languages are separate files, so a change to one does not update the other.

### Change the address, email or menu labels

Edit `src/i18n/ui.ts`. The change appears on every page.

### Add or replace an image

Put the file in `public/images/` (or `public/images/photos/`) and refer to it with a root path, for example `<img src="/images/photos/new.jpg" alt="..." />`. Always provide `alt` text. Image files are stored in Git LFS; see below.

### Add a page

1. In `src/i18n/ui.ts`, add the key to `menuPages`, its URL segment to `slugs`, and its label to both `ui.en.menu` and `ui.cy.menu`.
2. In `src/i18n/meta.ts`, add a title (and optional description) for both languages.
3. Create `src/content/en/<key>.astro` and `src/content/cy/<key>.astro`, starting each with an `<h1>`.
4. Optional: add a `body[data-page='<key>'] #middle h1` rule in `site.css` for its header image.

If a content file is missing, `npm run build` fails with `TypeError: Cannot read properties of undefined (reading 'default')` while rendering that page. A missing label or title is not caught by the build, because there is no type-check step, so the page would render with a blank menu entry or title. The route file does not need changes.

### Add a language

This needs more than a new folder. Add the code to `langs` and a `ui` entry in `src/i18n/ui.ts`, a set of titles in `meta.ts`, a content folder, and a theme block in `site.css`. Update `pagePath` and `SiteMenu.astro`, which currently assume exactly two languages (the language switch links to "the other one").

### Allow a new third-party embed or script

`public/_headers` sets a Content-Security-Policy. Anything loaded from a new domain (an iframe, script, image or API call) is blocked until its origin is added to the relevant directive (`frame-src`, `script-src`, `img-src`, `connect-src`). Check the browser console if an embed shows up blank.

## Deployment

The site is deployed with **Cloudflare Pages**, connected to this GitHub repository. Cloudflare builds and publishes automatically on each push.

These are the settings the repository is written for. Confirm them in the Cloudflare Pages project settings (the dashboard is not stored in this repository):

| Setting | Value |
|---|---|
| Production branch | `main` (the branch that updates the live site) |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22, from `.node-version` |

- A push to `main` updates the live site.
- A push to any other branch gets a separate preview deployment. Use this to check changes before merging: create a branch, push it, and open the preview URL from the Cloudflare Pages dashboard or the GitHub check.
- `public/_headers` is applied by Cloudflare Pages. It has no effect in `npm run dev` or `npm run preview`.
- `dist/` and `node_modules/` are build output and are not committed.

### Not-found pages and old URLs

Unknown URLs get `dist/404.html`, which links to both home pages. The previous site used URLs like `/index-w.html` and `/capel.html`. They are no longer served and are not redirected. To redirect any of them, add a `public/_redirects` file (see the [Cloudflare docs](https://developers.cloudflare.com/pages/configuration/redirects/)).

## Dependencies

The only dependency is `astro`. Cloudflare installs with `npm ci`, which fails if `package-lock.json` does not list the Linux builds of platform-specific packages such as `sharp` and `esbuild`. A lockfile written on macOS with a newer npm can leave them out. If a build fails at the install step with "Missing: ... from lock file", regenerate it in a clean directory with the same npm major version as Cloudflare:

```sh
mkdir /tmp/lock && cp package.json /tmp/lock/ && cd /tmp/lock
npx -y npm@10 install --package-lock-only --ignore-scripts
cp package-lock.json -t <repo>
```

To check the result, run `npm ci` in a fresh copy of the repository.

## Images and Git LFS

`.gitattributes` stores `*.jpg`, `*.jpeg`, `*.png` and `*.gif` in Git LFS. Install [Git LFS](https://git-lfs.com) and run `git lfs install` once before cloning or adding images. Without it, images are checked out as small text pointer files and the site shows broken images locally.

## Conventions

- Keep the existing copy as it is unless you intend to change it. It includes spellings carried over from the original site.
- Keep the English and Welsh versions of a page structurally the same, so the layout looks the same in both.
- The copyright year is generated at build time and refreshed in the browser. Do not hard-code it.
- The layout is a fixed 800px design (`<meta name="viewport" content="width=800">`). It is not responsive.
