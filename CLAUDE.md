# Project CLAUDE.md: tech-geek-dev

z4nta0's developer portfolio (React, Vite, React Router, deployed on Netlify
at https://techgeek.dev/, now live). Every rule in the user-level
CLAUDE.md applies here; this file records only what's specific to this
project. ease-my-life, reese-roofing, seal-and-shield, tonys-toppers,
the-bernie-bears, and hair-designs have already been converted to those rules
and serve as worked examples, with the-bernie-bears the closest match.

## Origin and sibling sites
Decided 2026-10-12. This project began as a copy of `../tech-geek-support`
(live at https://techgeek.support/), which held the portfolio, tech support
articles, and digital greeting cards on one site. That site is splitting into
three:
- **techgeek.dev** (this project): the developer portfolio only. The Support
  and Cards pages were cut out on 2026-10-12.
- **techgeek.support** (`../tech-geek-support`): tech support.
- **techgeek.cards** (`../tech-geek-cards`): the greeting cards.

All three share one design so they read as a family, and this project is
converted first, so its design becomes the shared base the other two use,
through the shared design package (step 14). TechGeek.cards is converted
next and TechGeek.support last (decided by the user 2026-10-13), since the
support site's content can only be cut out of it once it's live elsewhere.

## Kind of site
Decided 2026-10-12. z4nta0's real portfolio, so the site is indexed and gets
normal SEO, not local SEO (no storefront, hours, or service area), and never
the demo treatment.
- **Structured data**: a `WebSite` for this domain and a `Person` named
  z4nta0, never a business.
- **Name**: z4nta0 wherever the owner's name appears (the author meta, the
  structured data, copy), and https://github.com/z4nta0 as the GitHub link.
- **Contact email**: contact@techgeek.dev (set up by the user 2026-10-13). The
  contact form sends through Netlify Forms (decided by the user 2026-10-13,
  as in ease-my-life, replacing a Netlify function that called EmailJS): a
  hidden copy of the form in `index.html` registers its fields, the page
  posts them form-encoded to `/` as form `contact` with a `bot-field`
  honeypot, and Netlify emails each submission to the address set in its
  dashboard, with the visitor's email as the reply-to.

## Content
Decided 2026-10-12 by the user, in the step 7 content review.
- **Stats** (Home's strip and About's floating facts): "10+ Years
  Experience" (z4nta0 has been a developer since 2013) and "100% Client
  Satisfaction" are written as is. "Projects Shipped" and "Happy Clients"
  are counted from `ui/projects.ts` (`SHI_COU_NUM`, every record plus 1
  for this site, which the Work page leaves out since its visitors are
  already here, decided by the user 2026-11-19, and `CLI_COU_NUM`, the
  records whose `cliBoo` is true), so they grow as
  projects are added, and always end in a plus, since older projects that
  are no longer online still count. The client sites are Hair Designs, The
  Bernie Bears, Tony's Toppers, Seal and Shield, Reese Roofing, and Heritage
  Baptist Church of Bolivar, MO; Ease My Life, TechGeek.support,
  TechGeek.cards, Come Hang, Lake Pomme de Terre Eats (added 2026-12-06), and
  Echoes Technical Services are z4nta0's own.
- **Archived projects** (added by the user 2026-12-25): two older sites shown
  from their Internet Archive captures, their cards reading "Archived Site"
  (`arcBoo`) and linking to the capture, with no GitHub link, since their
  source is gone. Neither is featured on Home.
  - **Echoes Technical Services** (2013), z4nta0's first website, a developer
    portfolio and computer help service at s1lentechoes.com from summer 2013
    to 2018. The archive holds it from October 11, 2015 to March 18, 2018, and
    the card uses the last capture. Its banner photo and tint in that capture
    point at the host's suspended page, so the capture script answers them
    from their October 2017 captures.
  - **Heritage Baptist Church of Bolivar, MO** (2018), a client site built for
    family, with a PHP and MySQL backend for member accounts, a member chat,
    and events members post and comment on. z4nta0 ran it from about August 4,
    2018 to March 18, 2022, when others at the church took it over, so the
    card uses the March 18, 2022 capture, not the live site. Its hero photo was
    never archived, so the screenshot starts at the bar below it.
  - **Tags**: both were Apache sites of plain HTML, CSS, and JavaScript.
- **Reese Roofing is a mockup**, not a real business (see its own
  CLAUDE.md), so its project description says so.
- **Skills**: Home's ticker lists TypeScript, React, Node.js, Next.js, and
  Vite. About's grid keeps everything z4nta0 has worked with, even outside
  the listed projects, minus Tailwind, GraphQL, PostgreSQL, Redis, Prisma,
  Elasticsearch, AWS, and Nginx, which were removed.
- **Confirmed as accurate**: Home's hero (the availability label, the code
  window, and the badge, 100% Open Source until 2026-11-01, when it became
  100% Source Available with the license below), About's values and timeline,
  Work's process steps, and Contact's budget ranges, availability, and
  response time.
- **Removed**: About's Download CV button, which linked to a file that
  never existed.
- **Copy**: American spelling throughout, and no em dashes.
- **Home's featured projects** (decided 2026-10-13): four featured projects
  picked at random on each visit (`ranPicFun`, once each time the page opens), set two by
  two on desktops and tablets and one column on phones. Four keeps every row
  even; the pick changes from visit to visit.
- **Services** (decided 2026-10-13): Local SEO Optimized, Frontend
  Development, Backend Development, and Hosting & Maintenance, the fourth
  added after the greeting cards service was cut, so the four-column grid
  keeps even rows and the section covers a site from build to upkeep.
- **Ko-fi** (decided by the user 2026-11-01): the README carries the shared
  Support section directly above its License section, and About closes with a
  white Support My Work band inviting a tip, its "Buy Me a Coffee" button
  opening https://ko-fi.com/techgeekdev in a new tab. The address is written
  into `pages/about/about.tsx` (`TIP_URL_STR`) rather than read from a
  Netlify environment variable as in ease-my-life, since it's public and the
  same in every build. About was chosen over the shared footer, which would
  ask on every page of all three sites, and over Contact, which is for paid
  work. `tests/interaction/ko-fi.spec.ts` checks the link.
- **License** (decided by the user 2026-11-01, per the user-level Licenses
  rule): the code is source available under the PolyForm Noncommercial
  License 1.0.0 in `LICENSE.md`, whose note keeps the written content,
  images, and TechGeek name and marks all rights reserved. The site never
  calls the code open source, so About's Support paragraph says its source is
  available to read and learn from.
- **Closing banner** (decided 2026-10-13): Home's "Let's Work Together"
  banner is a rounded orange card on the ivory, with ink text and an ink
  button, so it reads apart from the dark footer below it. Focus rings
  inside it draw in ink, since the dark orange ring would vanish against the
  card.

## Card Grids exception
Decided 2026-10-13 by the user, for this project only. Work's project grid
is exempt from the user-level Card Grids rule: its cards change with the
filter and grow as projects are added, so even rows can't be kept. Its rule
here is to keep the rows as even as possible, with an unequal last row
allowed; it steps through three, two, and one columns at 1,024px and 640px,
and a short last row sits centered (decided 2026-10-13), the cards laid out
as a centered wrapping row whose widths match those columns, so it holds for
any number of projects.
Every other card grid on the site keeps even rows.

## Directory structure
Decided 2026-10-12, matching the-bernie-bears' adaptation of the user-level
"### Directory structure" layout to a website with routes. This is the
target layout step 5 moves to.
```
src/
  main.tsx               entry point
  app.tsx                the route table, and the design package's bar and
                         footer with this site's details
  assets/                images/ (the project screenshots Home and Work
                         both show)
  pages/
    home/                the home page
    work/                the Work page
    about/               the About page and its portrait
    contact/             the Contact page
    not-found/           the 404 page every unknown path shows
  ui/                    what more than one page uses (the background
                         pattern, the section header, the tag, the project
                         card and the project list), plus the page list the
                         bar and footer link to
  styles/                styles.css only: this site's layout values and its
                         own keyframe, loaded after the design package's
                         fonts.css, tokens.css, and base.css
  utils/                 promise.ts and reload.ts, the app-agnostic helpers
                         the page loader uses (added 2026-12-25)
```
Outside `src/`: `public/` (the favicon set, the social preview card,
`robots.txt`, the sitemap, and Netlify's `_redirects` and `_headers`),
`design/` (the
original images and the scripts that render them, and the business card
artwork in `design/business-cards/`), and `tests/`.

## Unused files
Decided 2026-10-12, the same as the siblings. An unused image is listed for
the user to confirm before it's removed (the business card SVGs are kept on
purpose, see "## Deferred items"). Any other file that nothing references is
removed without asking, and Windows `:Zone.Identifier` download markers are
deleted whenever they turn up (and ignored by git).

## Cleanup plan
Decided 2026-10-12, following the-bernie-bears' order. Steps 1 through 10 go
on the `cleanup-code` branch, step 11 on `site-features`, and the close-out
on `close-out`.
1. **Project setup**: this file, the dead EmailJS client code removed
   (`src/lib/emailjs.ts`, `src/env.d.ts`, the commented-out calls, and the
   `@emailjs/browser` package, since the form sends through the Netlify
   function), the unused `NavLink` type and `longDescription` field removed,
   and `.gitignore` copied from the siblings. Done 2026-10-12, with an
   identical JavaScript bundle.
2. **Dependency upgrades**, one at a time with a build check after each:
   React Router 6 to 8 (the single `react-router` package, replacing
   `react-router-dom`), then React, Vite, `@vitejs/plugin-react`, and
   TypeScript to the siblings' versions, plus `@types/node`. Each is checked
   against the previous build with screenshots, computed styles, and axe in
   all three engines. `tsconfig.node.json` is currently a copy of
   `tsconfig.json` and gets the siblings' split (`tsconfig.app.json`,
   `tsconfig.node.json`). Done 2026-10-12, in four commits.
   - **How it was checked**: a scratchpad capture script (using this
     project's Playwright and the-bernie-bears' axe, since this project's
     suites come in step 4) served each build and captured every route plus
     a missing path at 390px and 1,440px, and the open phone menu, with every
     animation and transition jumped to its end: full-page screenshots,
     every element's computed style at rest, each link and button hovered,
     each Tab stop focused, axe, and a behavior log (the menu, a menu link,
     the contact form against a stubbed email function, the Work filters).
     Two captures of one build matched exactly, except that WebKit now and
     then redraws one page a few color levels differently (a different page
     each time, never more than 10 levels), which counts as noise.
   - **Vite 8.3** with `@vitejs/plugin-react` 6.1 and `@types/node`:
     byte-identical CSS, and every capture matched.
   - **React 19.3**: every capture matched. The bundle grows by about 8.5 KB
     gzipped, React's own size.
   - **React Router 8.4**: every import moved to `react-router`, every
     capture and behavior check matched, and `npm audit` is clean.
   - **TypeScript 6.0.3**: the configs split into `tsconfig.app.json` and
     `tsconfig.node.json` (which now type checks `vite.config.ts`) under a
     references-only `tsconfig.json`, and the build and a new `typecheck`
     script run `tsc -b`. Byte-identical build, and the dev server runs.
   - **Baseline accessibility**: axe already reports color contrast
     failures on every page (10 to 45 elements each) and a heading-order
     failure on Work, for steps 4 and 9.
3. **ESLint**, set up from the siblings' `eslint.config.ts`. Done 2026-10-12
   with the-bernie-bears' copy unchanged and the siblings' versions; the
   repository lints with no findings, and `tsconfig.node.json` type checks
   the config too.
4. **Playwright and axe** in all three engines, with baseline screenshots of
   every route at phone and desktop widths and the open phone menu, taken
   before anything moves. Its dev server runs on port 5194 (the siblings use
   5190 through 5193). Whatever the current site already fails is listed
   here for the step that fixes it. Done 2026-10-12 (see "## Test suites").
   The interaction and SEO suites join in step 11, once there's something
   for them to check. Everything below fails on the current site, in every
   engine unless noted:
   - **The closed phone menu stays live** (every page, every width): the
     drawer is only moved out of view, so its links take Tab stops while off
     screen ("Home", "Work", "About", "Contact" focused but not on screen),
     and its "Hire Me" link overlaps the bar's logo, links, button, and
     toggle, which accounts for most of the responsive suite's overlap
     failures: step 8, when the menu's state moves to attributes.
   - **Contrast** (serious, every page): the orange text and buttons, the
     wordmark's ".dev", the code window, filter labels, tags, the footer, and
     Contact's labels and submit button: step 9, raised with the user first.
   - **No reduced motion**: `fadeUp`, `tickerScroll`, and the other
     animations all play: step 8.
   - **Contact's fields have no visible focus indicator** (the name, email,
     budget, and message fields): step 8, with the focus ring rule in step 11.
   - **Heading order** on Work (a project card's `h3` under the page's `h1`
     with no `h2` between): step 6.
   - **Sideways scrolling**: the Home hero's heading is wider than a small
     phone, scrolling the page about 75px at 320px, 35px at 360px, and 5 to
     10px at 390px (the reflow check fails Home and the menu state at 320px),
     and the hero heading spills its box at most widths up to 480px and again
     from 1,025px: steps 9 and 10.
   - **Other spills** the responsive suite reports at a few widths each, on
     About (around 1,024px), Contact (320px to 641px), Work (320px, 480px,
     768px), and the 404 page (360px to 480px): steps 9 and 10, rechecked
     once the menu no longer overlaps everything.
5. **Directory structure**: kebab-case files in the layout above, the fonts
   (Syne, DM Mono, Lora) self-hosted instead of loaded from Google Fonts,
   the single-page fallback moved from `netlify.toml` to
   `public/_redirects`, and the email function rewritten in TypeScript.
   Done 2026-10-12 in five commits:
   - **Fallback**: the same rule moved to `public/_redirects`, and
     `netlify.toml`, which held nothing else, was removed; Netlify finds the
     email function in its default `netlify/functions` folder.
   - **Source files**: moved into the layout above with only their import
     paths changed (each now naming its extension), plus the project type
     joining `ui/projects.ts` and `global.css` becoming `styles.css`. Module
     class hashes follow file paths, so the build can't be byte-identical;
     every capture matched instead.
   - **Images**: the portrait moved beside the About page, the project
     screenshots into `src/assets/images/`, and the unused business card
     SVGs into `design/business-cards/`, with a byte-identical build.
   - **Fonts**: the same latin files Google served, declared in
     `styles/fonts.css`; Syne (400 to 800) is variable, while Lora's italic
     and the DM Mono faces are single weights. The rendering suite matched
     apart from the WebKit flake (see "## Test suites"). The close-out removed
     the faces nothing used (DM Mono's light weight and its italic, and Lora's
     upright face), leaving DM Mono at 400 and 500.
   - **Email function**: `netlify/functions/send-email.mts`, written to the
     formatting rules and type checked through `tsconfig.node.json`, with
     `@netlify/functions` now a dev dependency for its types. Checked with a
     stubbed fetch on every path. It also fixes a bug: a send EmailJS refused
     read the reply twice, so the page always got a generic 500 rather than
     EmailJS's own status and explanation. Replaced by Netlify Forms on
     2026-10-13 (see "## Kind of site").
6. **Formatting, naming, and comment pass**, one file per commit, including
   `vite.config.ts` (adding the shipped-page minifier), `index.html`, and the
   email function, with the copy fixes (no em dashes). Done 2026-10-12:
   `vite.config.ts`, `index.html` (its mount element renamed `appMouDiv`),
   and every TypeScript file under `src/`, each checked by the rendering
   suite, the capture harness, or a text comparison, with baselines
   refreshed only for changed copy. The components are now `AppRooCom`,
   `NavBarCom`, `SitFooCom`, `GeoBacCom`, `SecHeaCom`, `TagLabCom`,
   `ProCarCom`, `HomPagCom`, `WorPagCom`, `AboPagCom`, `ConPagCom`, and
   `NotFouCom`, and the project list is `PRO_REC_ARR`.
   - **New shared file**: `ui/page-links.ts` (`PAG_LIN_ARR`), the page list
     the bar, the phone drawer, and the footer all render.
   - **Fixes along the way**: Work's project cards gained a visually hidden
     Projects `h2`, clearing axe's heading-order failure; the Contact form
     now treats a reply the email function marks as failed as an error
     instead of showing Message Sent; a stray-space and a children-comment
     bug were caught before commit by the JSX comment audits.
   - **Accessibility**: every remaining axe failure is color contrast
     (step 9).
7. **Content review with the user**: done 2026-10-12 alongside the Home,
   About, and Contact formatting (see "## Content"). The project and client
   counts now come from the project list (7+ and 5+), the unused skills and
   the CV button are gone, Reese Roofing is described as the mockup it is,
   and the copy is in American spelling with no em dashes.
8. **Hooks and CSS modules**: every page already has a module, so this
   mostly copies the shared global classes (`container`, `section`,
   `page-enter`, `mono`, `text-muted`, ...) into the modules that use them,
   moves the menu and active link to `aria-*` and `data-*` state, and gives
   every animation and transition its reduced-motion variant. Done
   2026-10-13 in fourteen commits.
   - **State and hooks**: the bar sets `data-nav-bar-scrolled`, the drawer
     `data-mobile-menu-open`, and Work's active filter pill
     `data-filter-button-active` (`aria-pressed` since 2026-11-10); the toggle's cross reads its own
     `aria-expanded` and the current link NavLink's `aria-current`. No
     JavaScript finds elements by class, so no hook attributes were needed.
     The closed drawer now turns invisible once its slide ends, which took
     its links out of the Tab order and cleared every overlap the responsive
     suite reported.
   - **Modules**: every module is formatted in markup order with regions,
     its media queries split one per element under each element's base rule,
     and every element reached through a tag selector given a class of its
     own (the project screenshot, the toggle's bars, Contact's thank-you and
     bold response time, Home's code). The global `container`, `section`,
     `page-enter`, `mono`, and `text-muted` classes were merged into each
     element's own rule with the values that actually applied: the global
     sheet loads after the modules, so `container`'s cap and padding always
     beat Work's and Contact's 640px hero caps and Home's hero padding, which
     the merged rules drop. Plain container wrappers gained `...Inner`
     classes, each page a `page` class for its entrance, and dead rules (the
     removed CV button's, a class with no rule) are gone. Vite reads module
     classes as camelCase keys.
   - **Animations that never played**: every module that named a global
     keyframe bare (`rotateSlow`, `pulse`, `fadeUp`) pointed at a scoped name
     that didn't exist, so Home's turning shapes, staggered hero entrance,
     and pulsing dot, Contact's pulsing dot, and the 404 page's turning
     hexagons never animated on the live site. At the user's choice
     (2026-10-13) they now play through `global()`, with the 404 drawing
     centered and Home's tipped square tilted through the `translate` and
     `rotate` properties so the turning transform can't undo them.
   - **Reduced motion**: every animation and transition has a variant, the
     `html` element stops smooth scrolling, and the reduced-motion check
     passes everywhere.
     It also cleared Contact's "no visible focus indicator" failures: the
     check read the fields mid-transition.
   - **Global sheet**: `styles.css` holds only the tokens, the base element
     styles, and the `fadeUp`, `pulse`, and `rotateSlow` keyframes; the
     unused utilities, keyframes, and two tokens are gone.
   - **Verified** after each module by comparing the built CSS rule by rule
     (as an ordered list, then as a set once rules moved), the rendering
     suite, and, where layout could shift, every layout box to three
     decimals. Chromium's baselines for Work, About, Contact, and Home were
     refreshed: once a page's entrance stops under reduced motion, Chromium
     draws its text off the animation layer with subpixel antialiasing (and
     on Contact rounds one fractional position 1px differently, every box
     unchanged). WebKit's Home phone and menu baselines were refreshed once
     two runs proved them deterministic.
   - **Checkpoint**: a full run passes 344 tests; what remains is contrast
     (step 9), the Home hero heading's spill and sideways scrolling (steps 9
     and 10), and Work's crowded filter row (step 10).
9. **Design tokens**: the siblings' core design numbers, this site's colors
   mapped to roles, the type, spacing, duration, easing, shadow, and focus
   ring tokens, and three-segment class and keyframe names. Built as the
   shared base the support and cards sites will copy. Contrast fixes (the
   orange on ivory is about 3:1) are raised with the user first, since the
   colors visibly change. Done 2026-10-13 in seven commits.
   - **Colors**: every color reads a role token. At the user's choice
     (2026-10-13), the bright orange (`--acc-mai-col`, #F26419) and blue
     (`--acc-sec-col`, #7DB9D8) stay as fills, while text in those hues
     reads darker OKLCH shades, `--acc-dar-col` (about #bd3000) and
     `--acs-dar-col` (about #126186); muted text is #646482, and
     `--tex-inm-col` (about #8181a1) is the muted text on the dark footer.
     Orange buttons carry dark ink text, with `--acc-hov-col` as their hover,
     and focus rings draw in the dark orange through `--foc-rin-col`. Roles
     this site adds beyond the shared set: `--acc-hov-col`, `--acc-dar-col`,
     `--acs-str-col` (the stronger blue the patterns and outlines draw in),
     `--acs-dar-col`, `--acs-tin-col`, and `--tex-inm-col`. The code window's
     three dots and its pale code text stay literal colors, since they draw a
     fixed editor look whatever the theme.
   - **Fonts**: `--fon-fam-mai` (Syne), `--fon-fam-sec` (DM Mono), and
     `--fon-fam-acc` (Lora's italic, for the occasional pull quote: About's
     lead and the phone menu's tagline), a role this site adds.
   - **Type and spacing**: the root is 68.75% (1rem is 11px) and the body
     reads the base plus 1 size. Font sizes, the vertical rhythm, vertical and
     horizontal spacing, border widths, radii, and text widths copy
     the-bernie-bears' scales, and paragraphs cap at Syne's measured 68 and 51
     characters (`--tex-wid-bas`, `--tex-wid-sma`). The bar's height is its
     own token, `--nav-bar-hei` (the p06 rhythm step, about 78.8px), which
     the heroes and sticky sidebar offset by. Layout widths (`--max-width`,
     the grid columns, the section header's 640px) wait for step 10.
   - **Motion**: durations read the `--dur-tra-*` and `--dur-ani-*` scales on
     the 18th power, the endless loops rounded up as expressive motion; the
     ease-out curve folds into `--mot-dec-eas`, beside the other four easing
     tokens; and opacities within 10% of a reciprocal power read it.
   - **Shadows**: the five elevation tokens replace the three rgba ones. Their
     values are fitted to this site's lighter shadows rather than copied from
     the-bernie-bears', so the support and cards sites should copy these.
   - **Names**: every module class has a three-segment name ending in its
     tag (`herTitHea`, `butPriAnc`, `pagEntDiv`), variants are double-dash
     modifiers, and elements copied across pages share one name. The shared
     keyframes are `contentEnterFadeUp`, `shapeLoopSpin`, and
     `statusLoopPulse`, and Home's ticker plays `ticInnDivLoopScroll`.
   - **Verified** with the built CSS compared rule by rule wherever the
     output shouldn't change, and the rendering suite in all three engines,
     its baselines refreshed for each visible change. axe passes everywhere.
   - **Checkpoint**, for step 10: the Home hero heading still spills and
     scrolls the page sideways on phones, Work's filter row crowds its last
     pill, and WebKit's reflow check also scrolls sideways on Contact and the
     404 page at 320px. The 404 page's huge pale number failed axe's contrast
     check on phones once the type scale moved it clear of the hexagons; at
     the user's choice (2026-10-13) it reads a deeper beige, the border color
     darkened to about #8d8475, which reaches the 3:1 large-text minimum.
10. **Horizontal layout**: discussed with the user before converting, per the
    user-level rules (the siblings chose the fluid horizontal rhythm). Done
    2026-10-13, followed the same day by a page-by-page review with the user.
   - **The horizontal rhythm** (the user's choice, matching every sibling
     but ease-my-life): applied in one commit (`7d027eb`), so `git revert`
     restores the fixed layout if it doesn't suit this site. The-bernie-bears'
     `--hor-rhy-*` steps join the tokens. `--con-max-wid` replaces
     `--max-width`, first at 1,920px over the second power (about 1,094px),
     then raised one step to the first power (about 1,449px, as in
     seal-and-shield, reese-roofing, and tonys-toppers), since the user found
     the content too narrow on large screens. `--gut-sid-pad` (step 016
     between spacing p01 and p04, about 19.3px to 44.9px) pads every centered
     column, the bar, the phone menu, the footer, and the 404 page. Column
     gaps and the larger card paddings clamp a horizontal step between
     spacing steps, the picture and sidebar columns clamp one between rhythm
     steps, and the section header caps at its subtitle's measure (about
     564px). Everything inside a component stays on fixed rem steps, and the
     breakpoints stay `@media` queries, as in the-bernie-bears.
   - **Overflow fixes**: Home's hero heading ("Experiences" is about 10em)
     and its stat figures size themselves by their own column or item
     through container units (`cqi`), the `h1` and the 404 number let their
     floors follow the screen below about 450px and 386px, and the wordmark
     eases smaller below about 364px with a snug phone gap beside the menu
     toggle.
   - **Hero gap**: every page's hero sits the same distance below the bar,
     `--her-gap-pad` (10vw between spacing p05 and p08, about 59px to 138px),
     and follows its content rather than the window's height, which had left
     about 421px of gap on an iPad Pro and none on a short phone.
   - **Home** (reviewed with the user): a fourth service, Hosting &
     Maintenance; the closing banner as an orange card on the ivory (see
     "## Content"); and the code window kept below desktop widths in its own
     revertible commit (`df46c7c`), beside the pitch at its natural width from
     769px to 1,024px and centered above it on phones (moved from under it on
     2026-10-18, so the stacked hero opens on its image the way the user's
     other sites do, and shrunk the same day to the p11 step's width with its
     code lines a step tighter, from about 346px tall to 285px, since it
     filled the first screen), its code at the base size and its badge's
     overhang following the room beside it. Its badge's top anchors to the
     code's bottom padding at each layout (decided 2026-10-18), so at every
     width it covers only the lower part of the closing brace, rather than
     more of the code as the padding shrank, which on phones had covered the
     line above.
   - **Work** (reviewed with the user): the process steps share one height
     in a row, form a two-by-two grid on tablets, and stack full width with
     down arrows on phones; the filter row takes its own line on phones and
     fades whichever edge still hides buttons, through ease-my-life's
     edge-fade helper (`pages/work/edge-fade.ts`); and a short last row of
     projects sits centered (see "## Card Grids exception").
   - **About** (reviewed with the user): the timeline alternates its
     milestones either side of a center line above 768px, interlocking by the
     p03 step, and centers its single column below that, under a centered
     heading; the portrait sits beside the paragraphs from 769px to 1,024px,
     the text column's children joining the hero's grid through `display :
     contents`, and stacks centered above the introduction on phones (moved
     from under it on 2026-10-18, as on Home, and one rhythm step smaller
     there, about 183 by 243px, so it doesn't fill a phone's first screen,
     with a small geometric drawing of hexagons and linked nodes, `porFloSvg`,
     filling the room either side of it). The same day the two fact cards
     moved off the photo, since the top one covered z4nta0's face at every
     width: each sits at its corner as before, sticking out sideways the same
     26px, but lifted above or dropped below the portrait so only about 17px
     of it overlaps the photo, with the column padded above and below to make
     room. On a tablet the portrait sits at the bottom of its rows with its
     bottom padding cancelled, so the top card's room comes out of the space
     the taller text column leaves rather than out of the heading.
   - **Contact**: reviewed by the user and left as it was.
   - **Card grids**: Home shows four random featured projects two by two (see
     "## Content"), Work's grid is the user's exception (see "## Card Grids
     exception"), and every other grid keeps even rows.
   - **Verified**: the responsive and accessibility suites pass in all three
     engines after every change, and the rendering baselines are refreshed
     for each intended change. Contact's faint circuit pattern now and then
     fails its screenshot in WebKit and Chromium, with nothing on the page
     changed; it passes on rerun.
11. **New features**: the 404 page brought in line, pages opening at the top,
    security headers (the form posts to the site itself), image
    optimization and the favicon set, the SEO pass and social preview card
    per "## Kind of site", interaction feedback, and the phone menu's scrim
    and inert page. Done 2026-10-13 on `site-features`:
    - **404 page**: its own title and noindex, and Get In Touch beside Go
      Home.
    - **Pages open at the top**: the-bernie-bears' `useScrTopFun`
      (`ui/scroll-top.ts`), with the interaction suite's navigation spec.
    - **Hire Me** in the bar and the menu became router links.
    - **Security headers**: `public/_headers` with a strict
      Content-Security-Policy (only the site's own files, data images for the
      select arrow until 2026-11-15, and form posts to itself), HSTS, and the
      rest of the siblings' set.
    - **Images**: `npm run screenshots` captures each project's live site
      (`design/images/capture.mts`, its originals git-ignored) and encodes
      them, the portrait was rebuilt from its 1,374 by 2,048 original, and
      `npm run icons` draws the favicon set from `favicon.svg`.
    - **SEO**: every page's own title, description, and canonical link,
      `robots.txt`, the sitemap, the Person and WebSite structured data, and
      the Open Graph and Twitter tags, checked by the SEO suite.
    - **Social preview card**: `npm run og-image` renders
      `public/og-image-3.png` (52 KB) from `design/og-image/card.html`, the
      wordmark at the p05 size, since Syne is too wide to fit the center
      square any larger. It was `og-image.png` until 2026-11-08, when its
      mark's inner hexagon moved to the p02 reciprocal opacity and its side
      hexagons' outline to the large border width, and each new name keeps
      apps from showing their cached copy of the old card.
    - **Interaction feedback**: every control grows its focus ring in, presses
      in or dims, and has a hover; the footer and the project cards' overlay
      draw their rings in the bright orange, and the overlay also shows while a
      link in it has focus.
    - **Phone menu**: a scrim with the page inert, the four ways to close it,
      and the extras the user approved, arriving one after another: Home's
      availability pill, the links in a labeled nav, Hire Me, the profile
      tiles (from `ui/profile-links.ts`, which the footer shares), the email,
      and the tagline.
    - **Phone menu extras** (asked for by the user 2026-10-13, after the
      sibling sites' menus, which they found too plain until dressed up):
      modeled on the-bernie-bears', done together with the scrim and the inert
      page since they change the same component, with the extras the user
      approved.
    - **Project screenshots by script** (decided by the user 2026-10-13):
      a script in `design/` takes a fresh screenshot of each project's live
      site and writes the optimized WebP into `src/assets/images/`, rerun
      whenever a site changes, as part of the image optimization. Screenshots
      were chosen over the sites' social preview images, which repeat each
      project's name, and the images stay local rather than loaded from the
      live sites, which would break when a site renames its image, weigh up
      to about 270 KB each, depend on six other sites staying up, and need
      every domain allowed in the security headers.
12. **Deferred items** below, as the user decides them.
13. **Close-out**: the README, the design scripts type checked, rule audit
    rounds until clean, and the version bump. Worked on 2026-10-14 on the `close-out`
    branch while the user was away.
    - **Design scripts type checked**: `tsconfig.design.json`, from the
      siblings, brings `design/` under the type check; all four scripts passed
      strict mode as they were.
    - **README** rewritten to describe the finished site, its two sister
      sites, every script and test suite, and the project's layout.
    - **Text measure check**: `tests/responsive/measure.spec.ts` walks every
      paragraph one character at a time; its first run capped four kinds of
      card description that ran up to 103 characters a line.
    - **Rule audit**: rounds of seven fresh reviewers, each reading its share
      of every file against both CLAUDE.md files, found about 150, 70, 50, 25,
      30, 25, 8, and 4 items, the eighth round only comments and alignment,
      so the audit stopped there. Most were stale comments, spacing,
      alignment, and token comments, but the real problems fixed along the
      way were:
      - Home's skills ticker ran out of pills and showed an empty band at wide
        widths;
      - Contact's form had the browser's validation turned off with no
        checking of its own, so a blank or malformed message could be sent
        (now covered by `tests/interaction/form.spec.ts`);
      - Contact's email row opened an empty tab, and a comment left unclosed
        in round 1 had hidden its rows' centering until round 2 caught it;
      - the project screenshots were a pixel wider than the cards declared;
      - the 404 page's hexagons painted over its text and buttons;
      - Home's tablet stats drew a stray divider at the grid's edge;
      - Work's empty-filter message lost its style to the global paragraph
        rule;
      - several press targets (the overlay, footer, and brand icons) needed
        WebKit's pointer pass-through, and keyboard users couldn't see a
        project card's links;
      - unused font faces and files, a dead pattern rule, unreachable
        defaults, and a decorative-only Person image were removed.
      The open questions the audit raised were settled with the user, the
      last (the sister sites' unguarded hash decode) once they took the
      package's guarded hook.
    - **Decided with the user** (2026-10-14): the version is 2.0.0, marking
      the finished portfolio; the footer's copyright reads the base size like
      the footer's other text; headings take the m01 line height, exactly 1,
      with any font that needs more room given it case by case; the project,
      service, and value cards turn their border the strong blue on hover;
      Work's cards no longer take the featured border, which only means
      something on Home; every opacity within 10% of a reciprocal power reads
      it, the SVG shapes through their `style` and the background patterns
      through `GeoBacCom`'s `patOpaStr`; the m05 step is quoted as 3.572px,
      its correct rounding; Contact's LinkedIn row shows "LinkedIn profile"
      rather than the address; ESLint's hooks rules also cover the `.ts` files
      under `src/`; and the About timeline's 2015 and 2026 rows were reworded.
      The heading, opacity, hooks, and m05 decisions went into the user-level
      rules too. The bar's mark, the footer's mark, and the footer's profile
      icons size by rhythm steps in CSS (p02, p02, and p01, about 25.6px,
      25.6px, and 19.3px, from 28px, 24px, and 18px) after a side-by-side
      look, and the tag keeps only its blue, since its orange and neutral
      variants were never used.
14. **Shared design package** (decided by the user 2026-10-13): the last step
    of this project, after the close-out. The package is built from this
    site's code (see the shared design package under "## Deferred items" for
    what it holds) and this site switches to it, since TechGeek.cards is
    converted next and needs it from its first day. TechGeek.support is
    converted last, because its content has to be cut out only once it's live
    elsewhere.
    Done 2026-10-14 on the `design-package` branch, as `techgeek-design`
    (`../techgeek-design`, https://github.com/z4nta0/techgeek-design), first
    released as `v0.1.0`:
    - **What moved**: the tokens, the fonts and their files, the base element
      styles and the two keyframes the bar and pages share, the bar and
      footer, z4nta0's profile links, the scroll and page description hooks,
      and the favicon artwork. The token comments were reworded for the whole
      family, and a Breakpoint Tokens section lists 640px, 768px, and 1,024px
      as commented-out tokens.
    - **What stayed**: the pages, the background patterns, the tag, the
      section header, the project card and list, the page list, the
      `shapeLoopSpin` keyframe only Home and the 404 page play, and the
      layout values, which `styles/styles.css` sets on the root after the
      package's stylesheets load. `app.tsx` hands the bar and footer this
      site's details (the `.dev` ending, the page list, Hire Me, the
      availability line, the email, the tagline, and the two sister sites).
    - **The favicon script stays here**: Node won't strip TypeScript types
      from a file inside `node_modules`, so `design/icons/render.mts` reads
      the package's artwork, copies it into `public/`, and draws the rest of
      the set from it.
    - **Installing it**: `package.json` names `github:z4nta0/techgeek-design#
      v0.7.3` (moved from `v0.1.0` on 2026-10-17, bringing the bar's
      clearance for scrolled-to links, top and bottom, and its menu up to
      1,024px, then to `v0.6.0` on 2026-11-08, bringing the skip link, the
      hook's own scroll restoration, and the menu closing on any link
      click, to `v0.7.0` the same day, bringing the bar link underline's
      leaving curve and a named easing token on every transition, to
      `v0.7.1` on 2026-11-10, bringing the footer icons' color-only hover
      and the profile links' new tab note, to `v0.7.2` on 2026-11-15,
      bringing the brand link closing the open phone menu, and to `v0.7.3`
      on 2026-11-19, bringing the skip link's hover lift only while it's
      focused). npm records the address over SSH, but falls back to HTTPS for
      a public GitHub repository, which a clean install with SSH turned off
      and an empty cache confirmed, so Netlify fetches it without a key. While
      the package and this site change together, `npm install --install-links
      ../techgeek-design` installs a copy of the local folder (a plain link
      would load a second React and need Vite to serve files outside the
      project), and a release goes back to the tag.
    - **Verified**: every suite passed after each move with every rendering
      baseline unchanged, and the favicon set and social preview card
      re-rendered byte-identical.

## Main content and skip link
Decided 2026-11-07, in the audit. The shared bar opens every page with a skip
link to `<main id='main'>` in `app.tsx`, which holds whichever page shows,
between the bar and the footer. The skip link and the bar live in
techgeek-design (from `v0.6.0`), and the main element here.

## Audit interaction decisions
Decided by the user 2026-11-08, in the audit.
- **Card hover**: only card-like items lift (the user-level rule this
  decision added). The project, service, value, and Work process step cards
  are drawn surfaces and lift with the strong blue border; About's skill
  groups and timeline entries sit straight on the page, and Home's stats are
  cells of one band, so none of them take a hover look.
- **Work's filter**: choosing a different technology fades the new count and
  grid up about 6px over the p02 duration while the old ones go at once (the
  count added at the user's choice later the same day). The page's load and
  the chosen pill pressed again play nothing.
- **Filter row edge fades**: each edge's fade offset is a registered length
  (`@property`), so a fade eases in as the row scrolls away from that end and
  eases out on reaching it.
- **Contact's swaps arrive only**: the thank-you replacing the form, the form
  coming back, and an error the next send clears each only arrive, the one
  they replace going at once (the user-level rule this decision extended),
  while the send button's label cross-fades between "Send Message" and
  "Sending…" in one cell, keeping the button's width.
- **The bar's scrolled look** is one state of the bar, so its background,
  border, and shadow keep the decelerating curve both ways, like a morph
  rather than indicators that arrive and leave.
- **Contact's rendering baseline**: Chromium repaints the bottom corners of
  one sidebar card a level apart between captures, so its desktop capture
  masks those corners and checks every other pixel.

## Second reset decisions
Decided by the user 2026-11-10, answering the second reset's requirements
audit.
- **Contact's sidebar rows** (email, GitHub, LinkedIn) are tiles styled as
  buttons, so they keep their 0.97 press scale.
- **The project cards' overlay buttons** ("Live Site" and "GitHub") keep a
  color-only hover, a decided exception to the button lift: during the
  close-out WebKit stopped registering a press on a lifted one.
- **Contact's sidebar cards and About's fact cards** are one-off information
  panels, so they take no hover look.
- **The footer's profile icons** hover by color only, with no lift, as links
  in a row. The change shipped in techgeek-design's `v0.7.1`.
- **Icons inside controls** all take the pointer pass-through, so a press on
  one lands on its control. Measured that day, every engine registers a press
  on an icon either way, so their comments give that plain reason rather than
  the old WebKit claim.
- **The 404 page** pads its top by the bar's height plus a spacing step, so
  its number clears the bar on short screens.
- **The images** are sized from frames measured in all three engines, three
  times rounded down: the screenshots 1,995 by 1,122 and the portrait 727 by
  963. Each kind has its own WebP quality in `design/images/render.mts`: the
  screenshots 0.85, and the portrait 0.93 since 2026-11-19 (from
  TechGeek.support's audit), the lowest at which its grain matched the
  original at 3x zoom, where 0.85 had smoothed it.
- **The skip link's slide-in**: the reduced-motion Tab walk is enough beside
  the navigation spec's whole-link-in-view check and the feedback probe's
  hover with motion allowed.
- **Work's filter state is announced** (R15): the chosen pill carries
  `aria-pressed`, which its module styles, and the count sits in a
  `role='status'` region that stays mounted while the count inside it
  remounts for its fade, so each new count is read out.
- **New tab links say so** (the user-level rule this decision added): the
  project cards' "Live Site" and "GitHub" buttons and Contact's profile rows
  end their names in a hidden "(opens in a new tab)", About's Ko-fi button
  keeps its "(opens Ko-fi in a new tab)", and the package's menu tiles and
  footer icons add it to their labels, from its `v0.7.1`.
- **The reload test** also checks `history.scrollRestoration` reads `manual`,
  since Chromium and WebKit restore a reload on their own.

## Page speed
Started by the user 2026-12-25, from PageSpeed's phone report on Home, which
scored 100 in its four main categories and 2 of 4 in Agentic Browsing.
Following TechGeek.support's and TechGeek.cards' fixes, each measured with
Lighthouse from a scratch folder against the build served with its
`_redirects` and compression, on the `page-speed` branch:
- **The script is split by page**: every page but Home loads its code as a
  file of its own (`PAG_LOD_OBJ` in `app.tsx`, read through React's `use()`
  on a promise `utils/promise.ts` tracks), and `main.tsx` waits for the first
  page's code through a promise chain, not a top-level await, before
  rendering. Home's script went from 98.8 KB to 92.6 KB compressed and its
  stylesheet from 12.5 KB to 8.6 KB. A page whose file has gone reloads the
  site once (`utils/reload.ts`), checked by
  `tests/interaction/page-load.spec.ts`, and the tests open a split page
  through `opePagFun` (`tests/support/states.ts`), which waits for the page
  to render. Every suite passed unchanged, rendering baselines included.
- **Raw pages**: the build writes `work.html`, `about.html`, and
  `contact.html`, copies of the built page that preload their page's script
  and stylesheet (`rawPagFun` and `modTagFun` in `vite.config.ts`), with a
  rewrite rule for each ahead of the catch-all, checked by
  `tests/seo/preloads.spec.ts`.
- **Fonts are preloaded**, all four (`PRE_FON_ARR`): Lora's italic loads on
  every first visit too, since the closed phone menu's tagline is in the
  page, and preloading it showed no cost to the first paint (about 752ms
  either way) while taking every font out of the dependency chain.
- **Screenshot copies**: each project screenshot ships 440, 680, 1,000,
  1,360, and 1,995px wide (`design/images/render.mts`), and the card offers
  them by width under a `sizes` string each page measured in all three
  engines (`PRO_SIZ_STR` in Home and Work). PageSpeed's test phone takes the
  680px copy, and Lighthouse's image finding (about 275 KB locally) is gone
  on Home and Work. The records name their screenshots instead of importing
  them, so the config can read the project list. The same render refreshed
  seven full copies from the captures taken 2026-12-06, which were newer
  than the shipped ones. `tests/responsive/images.spec.ts` checks each kind
  of screen picks the right copy, loading the screenshots one at a time,
  since WebKit drops a lazy load scrolled out of view and Firefox refuses to
  decode a lazy image that hasn't started loading.
- **Also**: `_headers` lets browsers keep `/assets/` for a year, the build
  and the dev server serve `llms.txt` written from the pages and the project
  list, every `/.well-known/` address answers 404, scripts ship with source
  maps, since the repository is public, and the project cards' "Live Site"
  and "GitHub" links name their project in their hidden text, since
  PageSpeed's "identical links have the same purpose" check found every
  card's links sharing one name. The live page carries no script from
  Netlify or Cloudflare (checked with a browser's user agent).
- **Work and About** (2026-12-25, from their phone reports, the only pages
  with findings after the first round): each page's largest paint is an
  image, the first project screenshot on Work and the portrait on About.
  Each raw page now preloads it at high priority (`imaTagFun` and
  `PRE_IMA_OBJ` in `vite.config.ts`), offering the same copies and sizes as
  the page's image, which `pages/work/project-sizes.ts` and
  `pages/about/portrait-sources.ts` hold for both, and
  `tests/seo/preloads.spec.ts` checks each preload is fetched once. Work's
  first three cards load at once (the first row on a phone, a tablet, and a
  laptop, measured in all three engines), the first at high priority, and the
  rest lazily. The portrait ships 336, 496, and 727px wide, each a little past the width
  it serves: the test phone needs about 320.4 device pixels and skipped a
  320px copy for the next one up, and a dense desktop needs about 485.04. The test phone's
  portrait went from 91 KB to 23 KB.
- **Left as is**: the stylesheet still blocks the first paint, since the
  security policy rules out inlining it; React and the router make up most of
  the roughly 41 KB Lighthouse still lists as unused; HSTS leaves out
  `preload` on purpose (see `public/_headers`); and Cross-Origin-Opener-Policy
  and Trusted Types are informational suggestions the site has no need for,
  since it opens no cross-origin windows it talks to and writes no HTML from
  strings. Work's filter row also lists as a non-composited animation, an
  unscored note: its edge fades ease a registered mask offset, which the
  compositor can't run. Two opacity overlays could reproduce it, but they'd
  need a wrapper around the scrolling row, and the fade repaints only that
  thin strip for about 209ms when the row reaches an end.

## Test suites
Added 2026-10-12, adapted from the-bernie-bears'. Playwright suites live in
`tests/`, one project per suite and engine in `tests/playwright.config.ts`,
which starts its own dev server on port 5194 (never the usual 5173, nor a
sibling project's own port) and a production build served by `vite preview`
on 5204 for the security suite, and stops both afterwards. Every suite runs
in Chromium, Firefox, and WebKit, Chromium as full headless Chrome
(`channel : 'chromium'`, added in the 2026-11-07 audit), per the user-level
rule. Results, screenshots, and traces go to
`tests/output/` (git-ignored); `npx playwright show-report
tests/output/report` opens the HTML report. The states the suites visit
(every route and the 404 page at 390px and 1,440px, plus the phone menu open
at 390px) are listed in `tests/support/states.ts`, whose `opeStaFun` skips
animations that repeat forever (the hero's turning shapes, the skills
ticker, and the status dots) when waiting for the page to settle. Its quick
scroll to start the lazy screenshots loading is followed by a second pass that
brings back any left unloaded (since 2026-11-15), since WebKit can drop a lazy
load scrolled out of view before it arrives, which timed out Work's phone
states once Come Hang made the page longer. Work with
GSAP chosen (`tests/support/work.ts`) and Contact after a refused empty send
(`INV_STA_ARR` in `tests/support/contact.ts`), at both widths, join the axe
scan, the scripted checks, and the policy check (decided by the user
2026-11-10). Work's empty-filter message is left out, since every filter comes
from a project's own tags and none can empty the grid.
- `npm run test:accessibility`: the pre-commit accessibility scan. axe-core
  checks each state against WCAG 2.2 A and AA plus best practices
  (`axe.spec.ts`), and scripted checks (`scripted.spec.ts`) cover link and
  button names (with every shown link that opens a new tab saying so), a Tab
  walk (order, traps, focus on screen, uncovered, and visible, and, since
  2026-11-10, every element from its first stop on that Tab should reach, so a
  trap that cycles back or holds focus on one control fails), reflow at 320px,
  and motion under reduced motion. axe's "needs review" results are printed
  and attached to the report rather than failing the run, except `bypass`,
  which fails, since every page opens with a skip link. Both specs run their
  tests in parallel (since 2026-11-19, as ease-my-life's do), since each
  opens its own state and the keyboard walks are slow.
- `npm run test:interaction`: how moving between pages and using controls
  behaves. `navigation.spec.ts` (from the-bernie-bears, added in step 11)
  checks that a footer link clicked at the bottom of each page opens the next
  page at its top, the current page's own bar link and a phone menu link do
  the same, and the bar's "Hire Me" link switches to Contact without
  reloading the site. Since the 2026-11-07 audit, when the shared package's scroll hook
  took over restoring positions, it also checks that back, forward, and a
  reload return to the exact earlier position, a fresh load opens at the top,
  a hash wins over a saved position, malformed saved positions raise no
  error, and the first Tab on every page reaches the skip link, which moves
  focus to the main element without changing the address. Its pages fix
  `Math.random`, since Home picks new featured projects each time it opens,
  which changed its height on the way back.
  The hash check fails on any `window.scrollTo` call after the hash change
  (since 2026-11-15, from TechGeek.support's audit), rather than only on one
  aimed at the saved position: Firefox records its own jump to the target as
  the entry's saved position before the hook runs, so a wrong restore aimed
  at the target. With the hook's hash guard broken, the old check passed in
  Firefox and the new one fails in all three engines.
  `feedback.spec.ts` (from the-bernie-bears, its probe replaced in the
  2026-11-07 audit, with its helpers in `tests/support/feedback.ts`) checks
  the interaction feedback rule on every shared state and form result (the
  filtered and refused-send states add no look of their own, since the chosen
  filter's look is a toggled state it flips): each reachable link and
  button looks different hovered than at rest, pressed than hovered, and
  focused (through `focus( { focusVisible : true } )`) than unfocused, and
  every property each of those changes, on it or anything inside it, has to
  ease. The project, service, process step, and value cards, which lift
  without being links, have to show and ease their hover, a project card's
  overlay has to show and ease in when its first link takes keyboard focus,
  and each toggled
  state (the menu toggle's cross, the current bar and drawer links, the open
  drawer and scrim, the scrolled bar, Work's chosen filter, and its filter
  row's two edge fades) is flipped off, on, and
  off by its attribute and has to ease both ways. The first Tab stop, now the
  skip link, grows its ring to full width, and under reduced motion every
  change stays but switches at once. Real clicks are blocked while it probes,
  and each look is read two frames after its change, once every finite
  animation on the element, inside it, and above it has finished, rather
  than after a fixed pause (since 2026-11-15, from TechGeek.cards' audit).
  Its tests run in parallel across the config's six workers, and the whole
  suite now takes about 18 minutes across the three engines, down from about
  an hour; the dev server's file watcher skips the test output, whose traces
  had kept it busy.
  `menu.spec.ts` (from the-bernie-bears) opens the phone menu on About and
  checks it lists the page links, both profiles, and the email over a scrim
  with the page inert, and that tapping the scrim, Escape (which returns focus
  to the toggle), tapping the brand, and widening the screen each close it,
  as does a Ctrl or Cmd click and a middle click on a page link, the
  "Hire Me" link, and a profile, and a plain tap on a profile, each opening
  a new tab.
  `form.spec.ts` (added in the close-out) answers the root's POST the way
  Netlify Forms does and checks that an empty form and a malformed email
  stay put and send nothing, while a filled-in form posts as form contact
  and shows the thank-you. It came from the audit finding that the form had
  turned the browser's validation off without checking anything itself.
  `filter.spec.ts` (added 2026-11-08) chooses a filter on Work and checks the
  count narrows and the new count and grid fade up, while the page's load and
  a press of the chosen pill play nothing, and reduced motion shows the result
  at once. Since 2026-11-10 it also walks back through the cards with
  Shift+Tab and checks each card link lands below the sticky filter bar, which
  WebKit's links didn't until Work handed the bar's measured height to them as
  their scroll margin.
  `ko-fi.spec.ts` (added 2026-11-01) checks that About's Ko-fi button points
  at the Ko-fi page with `noopener` and `noreferrer` and opens it in a new
  tab, answering Ko-fi's address itself so the test never leaves the site.
- `npm run test:rendering`: compares a full-page screenshot of every state
  with its baseline in `tests/rendering/baselines/`, with zero tolerance,
  under reduced motion, with the page's clock fixed to one date, since the
  footer's year comes from it, and with `Math.random` fixed, since Home picks
  its featured projects at random. Chromium and WebKit capture with
  `tests/rendering/hide-patterns.css`, which hides the faint background
  patterns (found by their `geoBacDiv` hook): those engines tile the SVG
  pattern fills a few color levels differently from run to run, which had
  spread from Contact to most pages. Firefox draws them the same every time
  and still checks them. Baselines are captured on Linux. After an
  intended visual change, refresh with `npm run test:rendering --
  --update-snapshots` and commit the baselines with it.
- `npm run test:responsive`: measures every route, the 404 page, and the
  open menu at 14 widths from 320 to 1,920px (the 640px, 768px, and 1,024px
  breakpoints and the pixel past each included), failing on sideways
  scrolling, an element partly past either edge with no clipping container
  below the body (the body hides sideways overflow, so it excuses nothing),
  a reachable control cut off at an edge, text spilling its box, or two
  reachable controls overlapping. `measure.spec.ts` (added in the close-out)
  walks every visible paragraph one character at a time at the same widths
  and fails a rendered line past 75 characters, or 60 for text below the body
  size, the upper limits of the text measure rule. Its first run found the
  project, service, value, and Response Time descriptions running up to 103
  characters, now capped at `--tex-wid-bas`.
- `npm run test:seo`: checks each page's head as the-bernie-bears' suite
  does (`head.spec.ts`): every page's own title, description, and canonical
  link, the 404 page's noindex, the tags swapping as a visitor moves between
  pages, the raw page carrying the home title and description for crawlers
  that run no script (read, with the social tags, from the production build
  since 2026-11-10, since scrapers read the minified page), the Person and WebSite structured data against the
  footer's profiles and Contact's email, `robots.txt`, the sitemap, the
  social preview tags and card, and every icon the head links to.
- `npm run test:security` (added in the 2026-11-07 audit, from
  the-bernie-bears): the baseline security suite. `headers.spec.ts` reads
  `public/_headers` for the policy (only the site's own origin, with no
  `data:` source, and forms posting to itself) and the hardening headers, searches the build for secrets, and runs `npm audit` on
  the shipped dependencies (Chromium only, since files read the same in
  every engine, skipping with a message when offline). `browser.spec.ts`
  loads every state from the production build with the headers applied and
  fails on any policy violation, or a new tab link without both `noopener`
  and `noreferrer`. One violation is filtered out, in WebKit only (decided by
  the user 2026-11-08): "style-src-attr blocked inline on select", which
  WebKit reports for every `<select>` from its own native control rather than
  anything the site sets. The fallback rule in `public/_redirects` is checked
  too, since the dev and preview servers fall back to the app on their own.
  No browser key ships, so none is allowed. Contact's select draws its
  chevron from `pages/contact/select-arrow.svg` (since 2026-11-15, per the
  user-level rule "## Dropdown Arrows: An SVG File", found in
  TechGeek.support's audit), and `vite.config.ts` turns off asset inlining,
  so the policy needs no `data:` images, which the headers check now fails.
- `npm test` runs every suite.
- **Flakes**: before step 8 the infinite animations kept moving while the
  suite captured, so a few states failed now and then. With every animation
  stopped under reduced motion they no longer run during a capture. A
  failure that two reruns don't reproduce still gets a rerun, not new
  baselines. One remains (2026-10-13): Chromium's contact-desktop fails
  about one run in five on two corner pixels of the sidebar's Response Time
  card, with nothing on the page changed.

## Hosting and DNS
Set up with the user 2026-10-14. techgeek.dev is registered at name.com, like
all of the user's domains, and uses Cloudflare's nameservers (corey and
khloe), on the Free plan, in front of Netlify, the same as easemylife.app.
The user's own sites use Cloudflare; the client sites don't.
- **Records**: `@` and `www` are proxied CNAMEs to `tech-geek-dev.netlify.app`
  (Cloudflare flattens the one on the bare domain), never fixed A addresses,
  which go stale when Netlify changes them (ease-my-life's had). Titan's two
  MX records (priorities 10 and 20), SPF, the `titan1._domainkey` DKIM key, the
  Google Search Console verification, and DMARC (`p=none`, reports to
  contact@techgeek.dev) are DNS only.
- **Settings**: SSL/TLS Full (strict), Automatic HTTPS Rewrites on, Always Use
  HTTPS and HSTS off, and a minimum of TLS 1.2.
- **Redirects and HSTS come from Netlify, not Cloudflare**: Netlify sends
  `http` to `https` and `www` to the bare domain, and `public/_headers` sends
  HSTS. Cloudflare passes all of it through, so it has no rules of its own.
- **Checked through Cloudflare** on the day: the pages, the redirects, every
  security header, the head tags, the crawler files and icons, the mail and
  verification records, and that TLS 1.0 and 1.1 are refused.
- **Netlify's DNS zone** was deleted 2026-10-16. Netlify still issues the
  site's own certificate, which Full (strict) requires, and renews it without
  the zone: it renewed on its own on 2026-12-12, checked 2026-12-25 against
  the certificate Netlify serves. The current one runs to March 13, 2027, so
  check the project's Domain management, HTTPS section after its next renewal
  (about mid-February 2027). If renewal fails, set `@` and `www` to DNS only
  for a few minutes, renew, and proxy them again.
- **DNSSEC** (turned on with the user 2026-10-16, with techgeek.cards and
  easemylife.app): Cloudflare signs the zone, and its DS record (key tag
  2371, algorithm 13, digest type 2) is entered at name.com, with Max Sig
  Life left blank. Before ever moving the domain off Cloudflare, turn DNSSEC
  off there and remove the DS record at name.com, then wait a day before
  changing nameservers.

### Putting a new TechGeek domain behind Cloudflare
The steps techgeek.dev followed, for TechGeek.cards and TechGeek.support:
1. **List the current records** from the domain's existing DNS (Netlify's
   Domains page lists the whole zone), including email (MX, SPF, DKIM) and
   any verification records such as Search Console's, which lapse if they
   don't move. A long value Netlify cuts short (a DKIM key) can be read in
   full from the live DNS.
2. **Add the domain to Cloudflare** (Add a domain, Free plan), then make its
   records match that list exactly: delete the A records the scan makes for
   `@` and `www`, add both as CNAMEs to the site's `.netlify.app` name set to
   **DNS only** for now, keep email and verification records DNS only, and
   add a `_dmarc` record if the domain has none.
3. **Set SSL/TLS** as above: Full (strict), Automatic HTTPS Rewrites on,
   Always Use HTTPS and HSTS off, minimum TLS 1.2.
4. **Switch the nameservers** at name.com to the two Cloudflare shows, then
   wait for its email saying the domain is active. The site and email keep
   working throughout, since both sets of nameservers give the same answers.
5. **Turn the proxy on** for `@` and `www` once SSL/TLS, Edge Certificates
   shows the Universal certificate as Active. Proxying earlier lets visitors
   reach Cloudflare before it has a certificate, a security error. The
   "not covered by a certificate" warnings on those records until then are
   expected.
6. **Check through Cloudflare**, as listed above. Resolvers that cached the
   old nameservers keep answering the old way for a while, so query Google's
   resolver (dns.google) and send requests to the address it gives.
7. **Delete the old DNS zone** a day or two later.
8. **Turn on DNSSEC**, only once the old zone is deleted, since the old
   nameservers keep answering unsigned for resolvers that still remember them
   (techgeek.cards briefly did): in Cloudflare, DNS, Settings, Enable DNSSEC,
   then enter its Key Tag, Algorithm, Digest Type, and Digest at name.com's
   DNSSEC Management, leaving Max Sig Life blank. name.com refuses a second
   copy of the same record with "Parameter value policy error". Once
   Cloudflare shows Success, purge the domain at
   https://one.one.one.one/purge-cache/ and https://dns.google/cache, then
   check that answers come back verified.

## Deferred items
Decided 2026-10-12 to leave these until the cleanup plan is finished, and
decided by the user on 2026-10-13 (step 12, on the `deferred-items` branch).
- **Linking the three sites** (decided 2026-10-13): the footer links to
  TechGeek.support and TechGeek.cards under its tagline, in the same tab,
  ahead of those sites' own conversions, which follow this project directly.
  Only the footer for now.
- **Tech Geek project entry** (Work and Home, decided 2026-10-13): stays live
  with its current screenshot until `../tech-geek-support` is finished (under
  a week), then its screenshot, description, and GitHub link are updated and
  a TechGeek.cards entry is added. Done 2026-11-01: the entry became
  TechGeek.support, described as the tech help site it now is, and
  TechGeek.cards joined after it with its own GSAP tag, both with fresh
  screenshots from `npm run screenshots`.
- **Business card SVGs** (`design/business-cards/`, decided 2026-10-13): no
  redesign, only the details changed to techgeek.dev and the text enlarged,
  since the printed cards' text was too small (the 11-unit text printed at
  about 4.3pt on the 3.5 by 2 inch card). The back's QR code was decorative
  squares that encoded nothing, so it's replaced with a real code for
  https://techgeek.dev/. Done 2026-10-13 with the user's pick of two options:
  the small text two type steps larger (about 7.5pt printed) and the name
  and wordmarks one step, the front's overlapping name and wordmark fixed,
  and the back set as the brand on the left beside a QR code about 2.4cm
  across, made with the qrcode-generator package outside the project and
  checked by decoding it. The text is set in Syne and DM Mono, so printing
  needs those fonts installed, and a test print should be scanned before an
  order.
- **Cloudflare** (asked for by the user 2026-10-13): done 2026-10-14, with
  ease-my-life's settings improved the same day. See "## Hosting and DNS".
- **Shared design package** (suggested 2026-10-12, shape decided by the user
  2026-10-13, built 2026-10-14 as step 14): a repository the three sites share
  as a GitHub dependency (`github:z4nta0/<repo>#<tag>`), holding the tokens,
  the self-hosted fonts and base element styles, the logo and favicon artwork,
  and the bar and footer. Each site keeps its own theme (this site's
  geometric, tech motif stays here) and its own layout widths and caps, on the
  same horizontal and vertical scales. Its tokens come in layers: the scales
  (core design numbers, rhythm, type, spacing, durations, easing, radii,
  borders, and shadows) shared and never overridden; the color and font roles
  shared as defaults a site may override; and the layout values (the content
  cap, side padding, and hero gap) as defaults each site overrides. The bar
  and footer take props for what differs (the wordmark ending, page links,
  tagline, menu extras, and sister-site links). It ships source, not a build,
  which each site's Vite compiles. Breakpoints can't be custom properties, so
  the package lists them as commented-out tokens in a region of their own,
  each with its value and what it switches (decided by the user 2026-10-13),
  and every site keeps the same ones, since the bar switches to its menu at
  1,024px (from `v0.3.0`, since TechGeek.support's and TechGeek.cards' bars
  ran out of room on tablets) and the footer stacks at 768px.
