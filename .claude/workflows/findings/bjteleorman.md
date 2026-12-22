# Findings: bjteleorman

Prototype for Biblioteca Județeană „Marin Preda” Teleorman. Everything below was
seen while building this branch; what was not tested says so.

## This branch does not follow AGENTS.md's file map

The original `src/`, `content/` and `public/` were removed and rewritten. Here:

| To change | Edit |
| --- | --- |
| Navigation, footer links, phones, address, weekly hours, holiday hours | `content/globals/site.json` |
| Events (sorted into running, upcoming, past by today's date) | `content/globals/agenda.json` |
| A page: `head`, `layout`, `meta` | `content/pages/<slug>.json` |
| A news article | `content/posts/<slug>.json` |
| What fields a block has | `src/lib/types.ts` |
| How a block is drawn (all in one file, `MAP` at the end) | `src/blocks/index.tsx` |
| Colours, type, spacing (plain CSS, no Tailwind) | `src/app/globals.css` |
| Fonts | `src/app/layout.tsx` |
| Mark in header and footer | `src/components/Logo.tsx`; `public/favicon.svg` and `public/og.jpg` are separate files |

There is no `header.json`, `footer.json`, `members/` or `categories/`.

## Where time was lost, and the fix

- **The 404 page was Next's English default, without header, footer or `lang`.**
  `not-found.tsx` sat in `src/app/(frontend)/` next to the only root layout, and
  the export ignored it for unknown addresses. Moving everything from
  `src/app/(frontend)/` to `src/app/` fixed it. `main` has the same folder
  structure; it was not tested there. Check any site with
  `grep -o '<title>[^<]*' out/404.html`.
- **Checking only 375 and 1440 px hid a real fault.** At 1081 px the round photo
  covered part of the search button. Overflow checks do not see overlap. Look at
  about 768, 920 and 1081 px too.
- **Dated content goes stale in a static export.** Open/closed status, the
  holiday strip and the agenda are computed in the browser, in the
  Europe/Bucharest time zone (`src/lib/dates.ts`, `src/components/useNow.ts`).
  Test with a fixed clock (`page.clock.setFixedTime` in Playwright) and wait for
  the page to become interactive before reading it: the HTML first shows the
  state from build time.
- **Key facts existed only as pictures on the source site** (holiday hours, user
  regulation). They were read from the images and typed out. Look at the images
  on a source page before reporting a fact as missing.
- **The online catalogue refused an automated request** (403 on an author page).
  Fetching stopped there. Titles and authors are plain text without deep links.
  The search form is a plain GET to the official catalogue; the address it opens
  was checked, the real results were not.
- **`npx eslint src` crashes** with a circular-structure error inside the config
  validator, so there is no lint result. Not tested on `main`.
- **zsh stops a command when a glob matches nothing.** Use `bash` scripts for
  batches of files.

## Found while checking the published site

- **An empty ring in a page heading looks like a missing picture.** `PageHead`
  without `image` drew a white circle on all articles, `/informatii-publice` and
  the 404 page. Articles now use the building photo (`HEAD_IMAGE` in
  `src/app/noutati/[slug]/page.tsx`, read with `getMedia(id)` from `src/data`).
  Pass `image` to every `PageHead`.
- **A last block with `tone: "ink"` melts into the footer**, which has the same
  colour. Use `grey` for the last block of a page.
- **An announcement is not a report.** Several source articles were published
  before the event, and the text said who "spoke" or what "was done". Compare
  "Publicat" with the event date; if only the announcement exists, write
  "invitați anunțați" or "programul anunțat". The archive heading is
  "Evenimente trecute" for the same reason.
- **"Pe loc" was not in the regulation** (the card page said it is issued on the
  spot). Check short headlines against the source too, not only body text.
- **An arrow in an `inline-flex` link drifts to the far edge when the label wraps**
  at 375 px. `More` in `src/components/Text.tsx` keeps it with the last word.
- The `news` block takes `skip: ["Program"]` to leave out kinds of article.
- All 38 links to bjteleorman.ro answered 200. The catalogue (`/opac`,
  `/opac/search`) answers 403 to automated requests, so its result page still
  needs one look in an ordinary browser.
- `montage` (ImageMagick) joins the screenshot slices of a page side by side,
  which makes reading 130 of them practical:
  `montage home-375-?.png -tile x1 -geometry +10+0 -gravity north home.png`

## Content shapes that work here

Holiday or other special hours, in `site.json` under `hours.special`; `null` means closed:

    "periods": [
      { "from": "2026-12-21", "to": "2026-12-24", "hours": ["8:00", "16:30"] },
      { "from": "2026-12-25", "to": "2026-12-27", "hours": null }
    ]

The strip on the home page disappears after the last period. `hours.week` has
seven entries, Monday first.

Agenda item; `end`, `time`, `months`, `place` and `href` are optional. Use
`months` when the source gives only months, so the page does not show made-up days:

    { "title": "...", "kind": "Proiect educativ", "start": "2026-10-01", "end": "2027-02-28",
      "months": "octombrie 2026 – februarie 2027", "text": "..." }

Text in `body` is a list, not Lexical JSON: a string is a paragraph with
`[text](/href)`, `**bold**` and `_italic_`; the other forms are `{ "h": "..." }`,
`{ "list": ["..."] }` and `{ "quote": "..." }`.

Marked gap: `{ "blockType": "placeholder", "text": "..." }`, drawn with a dashed border.
Any block takes `tone` (`plain`, `grey`, `ink`) and `id` (for `#anchor` links).

## Traps in build, publish and images

- A `$ref` to a missing record fails the build. An internal link to a missing
  page fails it too (`checkHref` in `src/data/index.ts`).
- `scripts/add-image.mjs` limits width to 1920 px but makes no smaller copy. For
  images over 1000 px, an 800 px copy was made with `sharp` as `public/images/<name>-800.webp`,
  with `"sizes": { "small": { "url": "/images/<name>-800.webp", "width": 800 } }`
  in the media record; `src/components/Img.tsx` turns that into `srcset`.
- Fonts need the `latin-ext` subset for ă, ș and ț.
- Replacing the whole `src/` makes a very large diff, and the publisher stops to
  look at it. Say so in the first commit message.

## Reusable parts

- `src/lib/dates.ts` with `src/components/OpenNow.tsx`, `WeekHours.tsx` and
  `Holiday.tsx`: live opening status and a holiday calendar for any institution
  with a counter.
- `src/components/AgendaList.tsx`: agenda that sorts itself, with an empty state.
- `src/components/CatalogForm.tsx`: search box that hands over to an outside catalogue.
- `src/components/Text.tsx`: small inline markup, simpler to write than Lexical JSON.

## What the instructions should have said

- Whether a site may replace `src/` completely, or should keep the original blocks.
- That the 404 page must be opened, not only written.
- That widths between phone and desktop need a look too.
- That the file map in AGENTS.md describes `main`, not every site branch.

## Image sources

All are the library's own published pictures. Numbers are the ids in `content/media/`.

| Id | Picture | Page |
| --- | --- | --- |
| 1, 2, 13 | Reading room (13 is a crop of 1) | https://bjteleorman.ro/prezentare/prezentare-generala/ |
| 3 | Children's section | same page |
| 4 | Adults' section | same page |
| 5 | Entrance | same page |
| 6 | Building | https://bjteleorman.ro/ (front page carousel) |
| 7 | Papadat-Bengescu exhibition | https://bjteleorman.ro/hortensia-papadat-bengescu-150-de-ani-de-la-nastere/ |
| 8 | Zaharia Stancu exhibition | https://bjteleorman.ro/zaharia-stancu-52-de-ani-de-la-moarte/ |
| 9 | New books, December | https://bjteleorman.ro/noutati-editoriale-5/ |
| 10 | Poster, Zilele Bibliotecii | https://bjteleorman.ro/zilele-bibliotecii-judetene-marin-preda-teleorman-trei-zile-dedicate-culturii-lecturii-si-dialogului/ |
| 11 | Poster, „În calea destinului…” | https://bjteleorman.ro/in-calea-destinului-autor-doina-chereches/ |
| 12 | Poster, Sărbătoarea Crăciunului | https://bjteleorman.ro/sarbatoarea-craciunului/ |
| 14 | Poster, „Biblioteca vine la tine acasă” | https://bjteleorman.ro/biblioteca-vine-la-tine-acasa-editia-a-iii-a/ |

Not used: event photos (pupils and private individuals) and writers' portraits
(unclear credit). The building and section photos are small originals, 620 to 750 px wide.

## Open placeholders

- Tariff for replacing a lost card (`content/pages/permis.json`).
- How a teacher books a class visit (`content/pages/programe.json`).
- Hours per section, if they differ, and accessibility (`content/pages/sectii.json`).
- Wheelchair and pram access, parking, public transport (`content/pages/contact.json`).

Also open: the mark is a proposal, because no vector logo was found on the
source site; no dates are published for the „Școala de Bani” meetings; the
source gives „miercuri, 17 decembrie 2026” for the Comana event, but that day is
a Thursday, so the weekday was left out.
