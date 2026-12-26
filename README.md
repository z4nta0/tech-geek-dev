# TechGeek.dev

The developer portfolio of z4nta0, a full stack web developer. It shows the websites and web apps z4nta0 has built, who z4nta0 is and how they work, and how to get in touch about a project.

Live at [techgeek.dev](https://techgeek.dev/).

It's one of three sister sites that share a design so they read as one family, and its footer links to the other two. The shared design (the tokens, fonts, base styles, bar, footer, and mark) lives in the [techgeek-design](https://github.com/z4nta0/techgeek-design) package, which each site installs:

- **[techgeek.dev](https://techgeek.dev/)**: this portfolio.
- **[techgeek.support](https://techgeek.support/)**: tech support help and articles.
- **[techgeek.cards](https://techgeek.cards/)**: interactive digital greeting cards.

## Stack

- **Node.js** 22.22 or newer (React Router 8 requires it)
- **Vite 8** dev server / bundler
- **React 19** + **TypeScript 6**
- **React Router 8** (Home, Work, About, and Contact, plus a 404 page for every other path)
- **techgeek-design**, the family's shared design package, installed from GitHub at a tagged release
- **ESLint 9** with typescript-eslint, and **Playwright** with axe-core for the test suites
- Deployed on **Netlify**, which serves `index.html` for every path (`public/_redirects`), sends the security headers in `public/_headers`, and handles the contact form through Netlify Forms

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Checks

```bash
npm run lint       # ESLint across the repo
npm run typecheck  # TypeScript across src/, the configs, tests/, and the design/ scripts
```

## Tests

```bash
npm test                    # every suite
npm run test:accessibility  # axe-core plus scripted keyboard, naming, reflow, and motion checks
npm run test:interaction    # page navigation, pages loading their own code, the phone menu, the contact form, the Ko-fi button, and every link and button's hover, press, and focus feedback
npm run test:rendering      # full-page screenshots of each page state against approved baselines
npm run test:responsive     # every page and the phone menu from 320 to 1,920px: no sideways scroll, spill, or overlap, every paragraph within its measure, and each screen downloading the screenshot copy cut for it
npm run test:security       # the _headers policy, a search of the build for secrets, npm audit, and no policy violations on any page of the production build
npm run test:seo            # titles, descriptions, canonical links, robots, social tags, structured data, the preview card, icons, robots.txt, the sitemap, llms.txt, and the files each page's raw HTML preloads
```

Each suite runs in Chromium, Firefox, and WebKit against its own dev server on port 5194, or for the security suite and the SEO suite's checks of what ships a production build served on 5204, so a dev server already running on 5173 is left alone. Reports land in `tests/output/` (git-ignored); `npx playwright show-report tests/output/report` opens the HTML report. The rendering suite's approved screenshots live in `tests/rendering/baselines/` and match to the pixel, so after a change meant to alter how a page looks, review the diff in the report, then run `npm run test:rendering -- --update-snapshots` and commit the new baselines with the change. Chromium and WebKit capture with the faint background patterns hidden, since they draw them slightly differently from run to run; Firefox still checks them. The baselines were captured on Linux, and font rendering differs between systems, so on macOS or Windows refresh them locally before relying on the comparison. If a browser is missing, `npx playwright install chromium firefox webkit` installs all three.

## Build

```bash
npm run build
npm run preview
```

## Images

The project screenshots, the portrait, the social preview card, the icons, and the Ko-fi page's pictures are all rendered by scripts, so they can be rebuilt whenever something changes:

```bash
npm run screenshots  # photographs each project's live site (or its Internet Archive capture), then runs npm run images
npm run images       # encodes the originals in design/images/originals/ as WebP where the site imports them
npm run og-image     # captures design/og-image/card.html as public/og-image-3.png
npm run icons        # copies the design package's favicon.svg into public/ and renders favicon.ico, the PNG icons, and the Apple touch icon from it
npm run ko-fi        # captures design/ko-fi/cover.html and profile.html as the PNGs uploaded to TechGeek's Ko-fi page
```

The originals in `design/images/originals/` are kept out of git, so a fresh checkout needs `npm run screenshots` (or the original files) before `npm run images` can run. To add a project, give it a record in `src/ui/projects.ts`, naming its screenshot, and a row in `SIT_REC_ARR` in `design/images/capture.mts`, add its name to the project list in `IMA_REC_ARR` in `design/images/render.mts`, then run `npm run screenshots`. To capture only some projects, name them: `node design/images/capture.mts come-hang && npm run images`. A site that's no longer online, or no longer the developer's work, is captured from its Internet Archive copy: its record sets `arcBoo`, so its card reads "Archived Site", and its capture row can answer a file the capture lost from another capture that still holds it (`subArr`) or start below a part that's missing (`topStr`). The script sends an archived page's Google Fonts to Google itself and tries a capture again when a font or image fails to load, since the archive sometimes refuses requests. Apps cache a link's preview card for days, so a changed card should get a new file name (`og-image-3.png`), with every tag in `index.html` that points at it updated.

## Project structure

```
src/
├── assets/            The project screenshots, each in five widths
├── pages/
│   ├── home/          Home page and its .module.css
│   ├── work/          Work page, its .module.css, edge-fade.ts (the filter row's scroll fades), and project-sizes.ts (how wide its cards show their screenshots)
│   ├── about/         About page, its .module.css, the portrait's three copies, and portrait-sources.ts (their widths and sizes)
│   ├── contact/       Contact page and its .module.css
│   └── not-found/     The 404 page every unknown path shows, with its .module.css
├── ui/                What more than one page uses: the background pattern, the section header, the tag, the project card and the project list (projects.ts), plus page-links.ts, the pages the bar and footer link to
├── styles/            styles.css: this site's layout values and its own keyframe, loaded after the design package's stylesheets
├── utils/             App-agnostic helpers: tracking a page's loading promise and reloading once when a page's file has gone
├── app.tsx            Root component and the route table
└── main.tsx           Entry point
public/                Files served at fixed addresses: the icons, the social card, robots.txt, sitemap.xml, and Netlify's _headers and _redirects
tests/
├── accessibility/     axe-core scan and scripted checks
├── interaction/       navigation, page loading, phone menu, contact form, and hover, press, and focus feedback checks
├── rendering/         screenshot comparisons, their baselines/, and the stylesheet that hides the background patterns
├── responsive/        layout checks across screen widths
├── security/          the headers policy, build secret, dependency audit, and browser policy checks
├── seo/               head tags, structured data, preview card, icon, crawler file, llms.txt, and raw page preload checks
├── support/           shared helpers: the page states the suites visit, the feedback probe, and the headers reader
└── playwright.config.ts

design/                Source artwork and the scripts that render it, not served
├── business-cards/    The business card front and back
├── icons/             render.mts, which builds the icon set in public/ (npm run icons)
├── images/            capture.mts and render.mts, which build the screenshots and the portrait (npm run screenshots, npm run images)
├── ko-fi/             cover.html, profile.html, and render.mts, which build the Ko-fi cover and profile picture beside them (npm run ko-fi)
└── og-image/          card.html and render.mts, which build public/og-image-3.png (npm run og-image)
```

## Design notes

- **Type pairing:** Syne, a wide display face, for headings, body text, and the wordmark; DM Mono for labels, buttons, and code; and Lora's italic for the occasional pull quote (About's lead and the phone menu's tagline). All three are self-hosted, their files and `fonts.css` coming from the techgeek-design package, so a visit makes no third-party requests.
- **Palette:** A warm ivory page (`#F5F0E8`) and a deep ink (`#1A1A2E`) for text and the footer, with a bright orange (`#F26419`) and a soft blue (`#7DB9D8`) as the accents. Text in those hues reads darker shades of each so it meets contrast.
- **Scale:** Every size, from type to spacing to motion, is a step on one scale built from the plastic ratio (about 1.32) on an 11px base, and layout widths grow with the screen between fixed bounds.
- **Theme:** A geometric, technical motif runs through the site: hexagons, grid and dot patterns, circuit lines, and a code window on Home.
- **Motion:** Each page fades up into place, and the hero's shapes turn slowly. Links, buttons, and cards respond to hover, press, and keyboard focus with a color shift, a small lift or press-in, and a focus ring that eases in, and the phone menu slides and fades in over a dimmed page with its rows arriving one after another. All of it turns off when a visitor's system asks for reduced motion, leaving only the instant color and position changes.

## Search and the contact form

Home, Work, About, and Contact are indexed, each with its own title, description, and canonical link, and the 404 page carries `noindex`. The structured data describes z4nta0 as a person and the site as theirs. `index.html` carries the home page's title and description, since link checkers and many crawlers read it without running the site's script; Work, About, and Contact set their own, and the 404 page its own title, and every page shares one social preview card, since link previews only ever read `index.html`.

The build also writes `llms.txt`, a summary of the site and every project for AI assistants, from `src/ui/projects.ts`, and every address in `/.well-known/` answers 404, so tools looking for manifests there don't read the app's page as one.

The contact form posts to Netlify Forms: a hidden copy of the form in `index.html` registers its fields, and Netlify emails each submission to the address set in its dashboard, with the visitor's email as the reply-to.

## Page speed

Every page but Home loads its code as a file of its own, and the build writes a copy of `index.html` for Work, About, and Contact that asks for that page's files early, with a rewrite rule for each ahead of the catch-all. The page preloads its fonts, browsers keep everything in `/assets/` for a year, since each file's name changes with its contents, each project screenshot ships in five widths and About's portrait in three, so a phone downloads a small copy, and Work's and About's own copies of the page preload the image their first screen shows. Scripts ship with source maps, since the code is public.

## Support

If this project is useful to you, you can support its development with a tip
on Ko-fi. It's never required, and always appreciated.

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/techgeekdev)

## License

Source available under the [PolyForm Noncommercial License 1.0.0](LICENSE.md):
free to use, copy, and change for any noncommercial purpose. The written
content, images, and TechGeek name and marks aren't covered, and remain all
rights reserved.
