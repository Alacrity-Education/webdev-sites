# Findings from earlier sites

Required reading before building or checking a site. It combines what the agents and the independent checks
learned on redesign prototypes for Romanian institutions, associations and firms, December 2026.

## Before building

1. Read `/robots.txt` of every source site in its own request, before opening any page. Follow "Reading existing websites" in `AGENTS.md`.
   Small sites can stop answering after a few dozen requests: leave two seconds between requests, keep every page you read, and stop at the first timeouts.
2. Look for a "we have a new website" notice and for a second official site. Two of the 11 organisations had moved; another kept its current news on a second domain.
3. Write down the original menu as a tree, then design. Skipping this cost the whole batch a second pass.
4. Look for copyright and terms notices too: in the footer, on a separate legal page, or as a picture. A notice that forbids reuse counts as a refusal (see `AGENTS.md`). The page can have another name ("Disclaimer", "Privacy-Copyright"), and branches or magazines on their own domain can have their own terms. Do this before the first helper starts, and look for a newer website of the same organisation.
   Check that the site names the same legal entity as the brief (name, tax number): several addresses belonged to another firm with a similar name.
5. Test one photo early, from the host that really serves it: it can refuse although the site opens. Read that host's `robots.txt` first.
   If `robots.txt` closes the picture folder, do not link its pictures either: build without photos and list them as "to be supplied by the firm".
6. A menu item is not proof of a page. Many load normally and are empty: fetch each one before linking to it. Take addresses from the links, not from the titles.
7. Facts are often only in posters or scanned PDFs (dates, opening hours, fees, rules). Look at them (`pdftoppm -r 80 -png file.pdf out`) before calling a fact missing, read scanned decisions to the last annex, then try activity reports, the reports of the parent body (town hall, county council), requests for quotes and job notices: these often give event dates, addresses and new managers. On WordPress, `/wp-json/wp/v2/posts?search=...` and `/wp-json/tribe/events/v1/events` often hold newer facts than the menu pages, if robots.txt allows them.
8. Official pages contradict each other on prices, hours and founding years. Use the most recent or most specific page, and write the difference in your report only (`problems`), neither on the page nor in the findings file.
9. An announcement proves a plan, not that the event took place. Write "announced for", unless a report or photos confirm it.
10. If no upcoming event is published, say so with the date you checked, and show past events with full dates.
11. Give each site its own subfolder in the scratch folder: agents that share one overwrite each other's files.
12. Check that the account can push, uses its GitHub noreply commit address and, if it publishes, is signed in to `cf`. The `cf` sign-in stopped working mid-run once.

## Faults that independent checks found on finished sites

- The home page said something that an inner page contradicted: an age range, a free course whose fee is unknown, a status that had ended. Read the home page last, against every inner page.
- Figures without a date. Prices, hours, staff numbers and quantities on the home page need their validity ("from 1 June 2025") or a short request to phone first; leave out figures too old to help a visitor.
- Research notes as page text. Pages speak to visitors, in the organisation's voice. "The official page does not say", "page read on 22 December", file names, comparisons between two official pages and remarks on their errors or gaps belong in your report (`problems`), nowhere in this public repository. On the page write one short line, such as "Confirm by phone before you come", and at most one source link per page. Before the last commit, search the built pages for "site-ul oficial", "pagina oficială", "nu precizează", "nedatat" and "citit" and keep only the footer notice and what a visitor needs.
- An old timetable or price list with its date only in small print. Put the date in the heading and the request to phone above the table, and mark no "next departure" or "today" in it.
- Events that end while the prototype is online. Every page and language that lists the event must change after the end date, not only the home page. Test with the clock moved past it.
- Certificates shown as valid after they expired, or for a withdrawn standard (OHSAS 18001 ended in 2021). Give the validity in one neutral sentence, or ask visitors to request the current one.
- Another company's brand in a photo. Look at every photo you link, enlarged.
- English left in menus, link labels for screen readers and buttons of a Romanian site. Search the built pages for it.
- Old hours or holiday hours under a plain "Program" heading. Put the validity in the heading.
- Map links that open a street search although the address has a number. Say so in the label, or link to a confirmed point.
- A wrong phone number or date on a secondary page: branches, departments, festivals. Check these against the official page as carefully as the home page.
- Tables with four or more columns hide figures on a phone. Stack the rows there.
- Links to other sites that now lead somewhere else. Request every external link and look where it ends, after reading that host's `robots.txt`; do not request Facebook or other hosts that refuse robots, and list those links as unchecked.
- Copied titles with cedilla letters (ş, ţ). Write ș and ț.
- "Today" marked in a weekly table on a legal holiday, while "open now" said closed. Use `todayInWeek` from `dates.ts` for the mark.
- Lists of doctors with days and hours: the request to confirm the doctor, the day and the hour by phone stands above the list, in normal text size.
- Instructions for patients (collecting a sample, preparing for a test) with a step missing. Copy them completely, in the organisation's words, even when they are awkward to write.
- Conditions left out of a price table ("plus 2.50 lei per km", "without VAT"). A condition in a column heading or a footnote belongs in the heading of our table too.
- Services, numbers or claims that we inferred: a phone number given to a department the organisation does not name for it, a rental offer read from the scope of a certificate. Leave a gap instead.
- Two published figures for the same thing on one page. Show one and ask visitors to confirm it.
- Old pages rewritten in the present tense: staff, clients, brands, promotions, "we are authorised". Give the year beside the statement or ask visitors to confirm.
- Official notices about funded projects (EU, PNRR) shortened or rewritten. Copy them word for word, with their titles and logos.
- No share picture (`og:image`) on some pages. Check every page.
- Markdown left in the text. Search the built pages for `](`.
- Authorisations, certificates and quality systems from an old text ("authorised by ISCIR", "certified ISO 9001"). Write "from the firm's presentation" with its year if one is published, then ask visitors to request the document in force. Do not state an end date as a reproach, and never the present tense.
- "Authorised dealer", "official partner" or "represents" beside a brand when the firm itself does not say so. Titles found only on an affiliated company's site, in a page description or in hidden text do not count.
- "In stock", "special offer" and price tables without a date. Call them products shown and ask visitors to phone for stock and today's price. Remove a price table whose period has ended.
- A year taken from the footer, a file date or an upload date and given to a list of works or clients. Mark the list as undated instead.
- Safety, health or legal advice that the firm does not publish. Leave a marked gap, for example for an emergency number; do not fill it from general knowledge.
- Product categories copied without reading the data sheet. If page and data sheet disagree on a figure, show neither as certain.
- Photos that look like stock or catalogue pictures, especially in the first screen, where they pass for the firm's own place or work. Use our own drawing or a layout without photos.

## What must not end up in the repository

Git history keeps what a later commit removes, so check before the first commit.

- Images that we did not make or modify (see "Images and people" in `AGENTS.md`).
- Personal details that the organisation's own public website does not publish.
- Readable names, dates or faces on gravestones, number plates, name badges and personal details in linked documents. Look at every photo and at every page of a linked scan, enlarged.
- Bank account numbers, and private phone numbers or e-mail addresses of a manager when the firm has a general one.
- Mistakes corrected by `git commit --amend` or a force-push after the first push. Others already have the old commit: make a new one.
- Remarks about the organisation's current website, in any file or commit message: its age, errors, gaps, contradictions or security. The repository is public, and the organisation may read it. The findings file holds the sources, where each menu item went, decisions, technical lessons and neutral questions ("Which opening hours apply now?"). Everything else goes in your report.
- Addresses of admin or control pages.

## Template traps

| Trap | Fix |
| --- | --- |
| `src/app/(frontend)/not-found.tsx` is not exported: `out/404.html` is Next's English page | One language: move `layout.tsx`, `not-found.tsx`, `globals.css` and `css.d.ts` to `src/app/`. Several root layouts: `src/app/global-not-found.tsx`, with its own `<html>`, and `experimental.globalNotFound: true`. Check with `grep -o '<title>[^<]*' out/404.html` |
| `public/_redirects` sends `/ro/*` and `/en/*` to the home page | Delete it, and add no rules of your own: our server does not read them and the publisher refuses the site |
| Alacrity data outside `content/` | Check `docs/`, `src/utilities/structuredData.ts`, `src/utilities/siteMetadata.ts`, `src/Footer/`, `src/Header/`, `src/components/Logo`, `src/components/PageLoader`, the favicon, the share image, and `lang="en"` in the layout |
| `posts` route publishes placeholder pages | Delete it if there are no posts |
| Deleting blocks, heros or collections adds type errors | `src/payload.config.ts` imports them. Remove it and the CMS wrapper in `next.config.js` too, or leave the files unused |
| `postcss.config.js` deleted | Keep it, with `plugins: {}` if Tailwind is gone; otherwise Next finds another one further up |
| `scripts/webdev build` passes with type errors | Run `npx tsc --noEmit` too |
| `npx eslint src` crashed on one site | There is no lint result to rely on |

You may replace the template's blocks with a few of your own and plain CSS. In most of these sites
that was quicker than restyling them. Keep `scripts/`, `.github/`, `.npmrc`, `package.json`, the lock
file, `src/data/`, a static export, `out/index.html` and `out/404.html`. Never change `scripts/` on a site branch.

For two languages, use one root layout per language (`src/app/(ro)/layout.tsx`, `src/app/(hu)/layout.tsx`),
so `<html lang>` is right, and keep all addresses in one table so the switch leads to the same page.

## Parts to copy

In `.claude/workflows/parts/`. Copy them into the site and set the colours.

| File | What it is |
| --- | --- |
| `SiteMenu.tsx`, `site-menu.css` | Dropdown menu: mouse, touch, keyboard, phone list. `menu-test.mjs` tests it |
| `dates.ts`, `useNow.ts` | Romanian dates, "open now", the "today" mark for weekly tables, special opening hours, legal holidays including Orthodox Easter, all in Romanian time |
| `add-photos.mjs` | Adds many photos at three widths, with alt text, focal point and source page |

Menu notes:

- A group's button only opens the group. Put the group's own page first inside the panel.
- Panels must touch the bar. With a gap, the panel closes while the mouse moves down to it.
- Menu buttons must be as tall as the bar, or an open panel covers the button beside it. `site-menu.css` does this if the header row has a `min-height` and no vertical padding.
- The phone menu starts below 1280 px. With seven items or a long name try 1320 px; with up to four short items 1024 px is enough.
- The example shown in a search box must give a result.
- Measure the header at 320 px with the menu open, and at 1920 px.
- A bare `a { color }` in the site's CSS beats the menu's colours. Use `:where(a:not(.sm a))`.
- With three groups and more than 30 links, set three columns. In one site a column fell outside the panel while the test passed.
- Links to a section need an `id` and `scroll-padding-top` equal to the sticky header's height.

## Text, type and images

- Load `latin` and `latin-ext` for ș, ț and ă; for Hungarian also check ő and ű. Marcellus has no ș or ț.
- Browsers break "Alege-ți" and "într-o" after the hyphen. Insert a word joiner (U+2060). Put a soft hyphen in long Hungarian compounds.
- Hungarian dates put the year first.
- Photos are linked by default (see "Images and people" in `AGENTS.md`). Check the file size first: originals are often camera files of several MB, and those need a smaller copy.
- Smaller photos often exist already; use them in `srcset` instead of a copy in git. WordPress: `name-768x<height>.jpg` (request it first, not every size exists). WordPress.com: `?w=960`. Blogger: `/w640/` instead of `/s320/`.
- Keep phone numbers, hours and "nr. 1" on one line (`white-space: nowrap` or U+00A0). Look at long e-mail addresses between 700 and 1100 px.
- Grid columns that hold photos need `minmax(0, 1fr)`. A plain `1fr` overflowed when the photos did not load. In a single column the children need `min-width: 0` too: the alt text of a missing photo widened the page on 3 of 20 sites. Look at every page once with photos blocked, not only the home page.
- Wix photos: `/v1/fill/w_1600,h_1067,al_c,q_80/` in the address gives a smaller copy. For a better logo or photo, try `pdfimages` on the organisation's PDFs.
- Check the digits of a font first. Alegreya Sans has only old-style figures, so a zero looks like an "o" in an IBAN. Write IBANs in groups of four and check them (mod 97).
- Never put a word joiner inside a link address: it breaks the link.
- Give the phone menu button a fixed width: "Închide" is wider than "Meniu" and made the name beside it wrap.
- Caption a photo with a place or person only if the source names it.
- Linked photos break when the organisation changes its website. Run `crawl.mjs` again shortly before a presentation.
- `scripts/add-image.mjs` makes one 1920 px file. Add smaller copies with `srcset`, or use `add-photos.mjs`.
- `sizes="100vw"` is wrong for a wide photo cropped into a tall box: the browser picks a file that is too small.
- Small logos: enlarge the largest published copy 10 to 16 times, threshold it, and trace it with `potrace`.
- Give a replaced picture a new file name, or caches serve the old one.
- Maps: draw them from OpenStreetMap data as SVG and keep the credit. Text in an SVG shrinks on phones, so enlarge it there.
- Put large SVG paths in a file under `public/` and use `<use href>`. Inline, React writes them twice into every page.

## Checking

Run these from a checkout that has `node_modules`:

| Command | What it does |
| --- | --- |
| `node .claude/workflows/tools/serve.mjs out <port>` | Serves a build like the live host, including the 404 page |
| `node .claude/workflows/tools/crawl.mjs <origin>` | Every page, link, `#section` and image; linked photos one every two seconds and site; whether linked photos load on our pages and are under 1 MB; title, language, noindex and the unofficial-site notice |
| `node .claude/workflows/tools/menu-test.mjs <url> <outdir>` | Every dropdown by mouse, touch and keyboard from 1920 to 320 px, and whether a panel covers a button in the bar. Without dropdowns, the bar and the phone list. Screenshots start with the site's name, or with a third argument. Only for `SiteMenu` |
| `node .claude/workflows/tools/contrast.mjs <origin>` | Text contrast on plain backgrounds |
| `node .claude/workflows/tools/shot.mjs <outdir> <name> <url>` | Screenshots at 1440 and 375 px |

- The browser tools ask other websites for photos once a second and keep them for a day, so a first run can take a minute or two. In your own Playwright scripts, call `photos(page)` from `tools/lib.mjs` before `goto()`.
- Test once with linked photos blocked: put `PHOTOS=off` before the `menu-test.mjs` or `shot.mjs` command.
- Look at 320, 375, 768, 1024 and 1440 px. Several faults showed only between phone and desktop.
- Compare the home pages of firms of the same trade side by side before finishing. Change one first screen when two share both layout and kind of picture.
- Open every dropdown and look at the longest panel yourself.
- Blank pictures in full-page screenshots are usually lazy loading, not a fault. Scroll to the picture and capture the viewport before reporting it.
- The tools use Brave or Chromium if installed; otherwise set `BROWSER_PATH`.
- Use a free port and check the page title: other sites are built on the same machine. `serve.mjs` stops without a clear message when its port is taken, and the test then runs on someone else's site.
- `crawl.mjs` counts external links but does not open them. Request each linked document once and look inside: some load normally and hold only a title. Compare the document with the title of its link: some open the wrong PDF. Copy addresses from the raw `href`; double spaces and decomposed ș or ț get lost in extracted text.
- YouTube answers 200 for private videos. Its `oembed` address shows whether a video is public.
- Open linked enrolment forms: they may be closed. When a deadline has passed, say so.
- After changing the menu breakpoint, test the widths just above it, in every language.
- Dates go stale in a static site. Compute "open now", "next" and "ended" in the browser, in Romanian time, and test with Playwright's `page.clock.setFixedTime`, including 25 December and 1, 6 and 7 January.

## Publishing

- For up to a minute after publishing, pages can load without styles. Wait, then check again.
- `scripts/webdev ship "message"` commits without a `Co-Authored-By` line. Commit first, then run it without a message.
- If `ship` says "No authentication token found", the commit is pushed but not published. Someone has to sign in to `cf`.
- The shell is zsh: quote patterns and paths such as `'src/app/(frontend)/page.tsx'`, or the whole command stops.

## Still open

- Nothing has been tested in Safari, on real phones or with a screen reader.
- The 404 page and `_redirects` are not fixed on `main`, so every new site repeats that work.
