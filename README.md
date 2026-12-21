# Capel Curig Community Centre website

Source for [capelcurigcommunitycentre.co.uk](https://capelcurigcommunitycentre.co.uk): a static, bilingual (English and Welsh) site. It is built with [Astro](https://astro.build) and deployed on Cloudflare Pages. It has no server code, forms or accounts, and its own code sets no cookies. It uses Cloudflare Web Analytics, which counts page views without cookies. Embedded third-party content (Google Maps and Drive, the Hallmaster booking calendar and the PayPal button) is loaded from those services and is covered by their own policies.

## Run it locally

You need:

- **Node.js 22.12 or newer.** `.node-version` pins 22, which is what Cloudflare uses.
- **Git LFS**, installed before you clone. Otherwise the images are checked out as text pointer files and show as broken. See "Images and Git LFS" below.

```sh
git clone git@github.com:Canolfan-Gymunedol-Capel-Curig/capelcurigcommunitycentre.co.uk.git
cd capelcurigcommunitycentre.co.uk
npm ci            # install dependencies from the lockfile
npm run dev       # dev server with live reload at http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:4321. Pages reload when you save a file. |
| `npm run dev -- --host` | Same, but also prints a Network address such as `http://192.168.x.x:4321`. Open it on a phone on the same Wi-Fi to check the mobile layout. |
| `npm run build` | Type-checks, then builds the whole site into `dist/` (10 pages plus the 404 page). Stops before building if the check fails. |
| `npm run check` | Type-checks the `.astro` and `.ts` files without building. It catches a missing menu label or a mistyped page key. |
| `npm run preview` | Serves `dist/` at http://localhost:4321, so you see the real build. Run `npm run build` first. |

Notes:

- There are no tests. `npm run build` is the check: it runs `npm run check` first, and Cloudflare runs the same command, so a type error blocks a deploy.
- `npm run dev` and `npm run preview` both ignore `public/_headers`, so an embed that works locally can still be blocked on the live site. See "Allow a new third-party embed or script".
- To check the Welsh pages, use the EN / CY switch at the top right, or go to `/cy/`.

## How the site is put together

Every page exists in both languages. English lives at the root and Welsh under `/cy/`:

| Page | English | Welsh |
|---|---|---|
| Home | `/` | `/cy/` |
| Facilities | `/facilities/` | `/cy/facilities/` |
| Booking | `/bookings/` | `/cy/bookings/` |
| Location | `/location/` | `/cy/location/` |
| AGMs | `/agm/` | `/cy/agm/` |

Each page is a file in `src/pages/`, and the file path is the URL: `src/pages/facilities.astro` is `/facilities/` and `src/pages/cy/facilities.astro` is `/cy/facilities/`. Every page file wraps its content in `src/layouts/Layout.astro`, which supplies the `<head>`, header, menu and footer.

```text
public/                 Copied to the site root unchanged (images, _headers)
src/
├── pages/              One file per page and language, plus 404.astro
├── layouts/Layout.astro  <html>, <head>, header, menu, footer
├── components/         Header, menu, footer, back-to-top, donate button, lightbox
├── i18n/ui.ts          Languages, page list, URL paths, menu labels and other UI text
├── site.ts             Address, email, company and charity details, shared meta description
└── styles/site.css     All styling, including the English and Welsh colour themes
```

### What lives where

- **Page text and images:** `src/pages/<page>.astro` (English) and `src/pages/cy/<page>.astro` (Welsh). Each file is the page's HTML inside `<Layout>`, starting at the `<h1>`.
- **Menu labels and other UI text:** `src/i18n/ui.ts`.
- **Address, email, registered company and charity details:** `src/site.ts`.
- **Page titles:** built by the layout as "Capel Curig: " plus the menu label. The English meta description is set with the `description` prop on the pages that have one (Home, Booking, AGMs), using the text in `src/site.ts`.
- **Colours and layout:** `src/styles/site.css`. The English theme is the default set of CSS variables at the top. The overrides under `html[lang='cy']` change only the header, menu and footer colours.
- **PayPal button (shown in the header):** `src/components/DonateButton.astro` (button ID `LU2XDK2588ZAS`).
- **Booking, location and AGM embeds:** iframes in the `bookings`, `location` and `agm` pages. Their sizes are classes in `site.css` (`embed-scheduler`, `embed-folder`, `map-embed`).
- **Home sections:** Capel Curig ("The village") and Funding are sections at the bottom of the Home page, each with its own `id` (`/#capel`, `/#funding`). They are not separate pages.
- **Two-column layout:** inside a page, wrap text and images in `<div class="col-left">` and `<div class="col-right">`. The columns sit side by side from 760px wide and stack on phones.

## Editing

### Change page text

Edit the matching file in both `src/pages/` and `src/pages/cy/`. The two languages are separate files, so a change to one does not update the other.

### Change the address, email or menu labels

Edit `src/site.ts` (address, email, company, charity) or `src/i18n/ui.ts` (menu labels). The change appears on every page.

### Style and wording

- Headings use sentence case ("Our community", not "Our Community"). Proper names keep their capitals.
- Edit both languages together. A Welsh speaker should check any new or changed Welsh wording.
- Welsh page headings match the Welsh menu label for that page, except the AGM page, which uses the full words as its heading and `CCB` in the menu and tab title.

### Add or replace an image

Put the file in `public/images/` (or `public/images/photos/`) and refer to it with a root path, for example `<img src="/images/photos/new.jpg" alt="..." />`. Always provide `alt` text. Image files are stored in Git LFS; see below.

### Add a page

1. In `src/i18n/ui.ts`, add the key to `menuPages` (it is also the URL segment) and its label to both `ui.en.menu` and `ui.cy.menu`.
2. Create `src/pages/<key>.astro` and `src/pages/cy/<key>.astro`. Copy an existing page and change `page="..."` and the content.

`npm run check` fails if a menu label is missing in either language.

### Enlarge an image in a lightbox

Add `data-lightbox` to a link that points at the full-size image and contains the thumbnail `<img>`; the thumbnail's `alt` text is reused for the enlarged image. Clicking it opens the image in a dialog on the same page, instead of a new tab. The floorplan on the Facilities pages works this way. Pages that use it include `<Lightbox slot="end" lang="..." />` from `src/components/Lightbox.astro`.

### Allow a new third-party embed or script

`public/_headers` sets a Content-Security-Policy. Anything loaded from a new domain (an iframe, script, image or API call) is blocked until its origin is added to the relevant directive (`frame-src`, `script-src`, `img-src`, `connect-src`). Check the browser console if an embed shows up blank.

## Deployment

The site is deployed with **Cloudflare Pages**, connected to this GitHub repository. Cloudflare builds and publishes automatically on each push. There is no separate deploy command and no deployment configuration file in the repository.

### Publishing a change

1. Edit the files and check them with `npm run dev`.
2. Run `npm run build`. It must finish with no errors, since Cloudflare runs the same command, including the type check.
3. Commit and push to `main`.
4. Cloudflare builds and publishes the site. Watch the build in the Cloudflare Pages dashboard, where it also shows the build log if something fails. Then reload the live site. Browsers cache pages and images, so a hard refresh may be needed.

To check a change before it goes live, push it to a branch other than `main` and open its preview deployment (see below).

### Rolling back

If a bad change goes live, either revert the commit and push (`git revert <commit>`, then `git push`), or redeploy an earlier deployment from the Cloudflare Pages dashboard. Reverting in Git keeps the repository and the live site in step.

### Settings

These are the settings the repository is written for. Confirm them in the Cloudflare Pages project settings (the dashboard is not stored in this repository):

| Setting | Value |
|---|---|
| Production branch | `main` (the branch that updates the live site) |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22, from `.node-version` |

- A push to `main` updates the live site.
- A push to any other branch gets a separate preview deployment at its own URL. Create a branch, push it, and open the preview URL from the Cloudflare Pages dashboard or the GitHub check. Merge to `main` when it looks right.
- `public/_headers` is applied by Cloudflare Pages. It has no effect in `npm run dev` or `npm run preview`.
- **Analytics:** Cloudflare Web Analytics is turned on from the Cloudflare dashboard (Web Analytics, or the Pages project's settings), not from this repository. Cloudflare adds its beacon script to the pages when they are served, so it does not appear in the source or in `npm run dev`. `_headers` already allows its two domains (`static.cloudflareinsights.com` and `cloudflareinsights.com`).
- `dist/` and `node_modules/` are build output and are not committed.

## Dependencies

The only runtime dependency is `astro`. `@astrojs/check` and `typescript` are dev dependencies used by `npm run check`. Cloudflare installs with `npm ci`, which fails if `package-lock.json` does not list the Linux builds of platform-specific packages such as `sharp` and `esbuild`. A lockfile written on macOS with a newer npm can leave them out. If a build fails at the install step with "Missing: ... from lock file", regenerate it in a clean directory with the same npm major version as Cloudflare:

```sh
mkdir /tmp/lock && cp package.json /tmp/lock/ && cd /tmp/lock
npx -y npm@10 install --package-lock-only --ignore-scripts
cp package-lock.json -t <repo>
```

To check the result, run `npm ci` in a fresh copy of the repository.

## Images and Git LFS

`.gitattributes` stores `*.jpg`, `*.jpeg`, `*.png` and `*.gif` in Git LFS. Install [Git LFS](https://git-lfs.com) and run `git lfs install` once before cloning or adding images. Without it, images are checked out as small text pointer files and the site shows broken images locally.
