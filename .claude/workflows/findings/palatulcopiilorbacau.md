# palatulcopiilorbacau: findings

## Where time was lost, and the fix

- **404 page was Next's own, in English, without `lang`.** `not-found.tsx` inside the route group `src/app/(frontend)/` is not used for unmatched addresses in the static export. Fix: move every route file from `src/app/(frontend)/` to `src/app/` and update `components.json`. Two comments in `scripts/bundle-static-assets.mjs` still name the old path.
- **Shell globs and brackets.** The shell is zsh: quote `'src/app/[slug]/page.tsx'`, and quote or avoid `--include=*.html`. An unmatched glob aborts the command.
- **`git rm` of everything in `public/` removes the directory.** Run `mkdir -p public` before writing the new favicon.
- **Deleting `src/blocks/Form/Map` adds type errors** in `src/blocks/Form/Component.tsx` even when no page uses the form. Here the import was replaced with `@/components/Map/MapClient`, shown only when coordinates are given.
- **`word-hyphen` breaks.** Browsers break "Alege-ți", "într-o" and "site-ul" after the hyphen, and may start a line with an en dash. `tipo()` in `src/palat/Text.tsx` inserts a word joiner (U+2060) and no-break spaces. It also keeps "1 iulie" together.
- **Checking only 375 and 1440 px missed two faults** seen at 768 and 1024 px (oversized discs, headline broken in three). Take one extra screenshot at each.

## What to change for what

| To change | Edit |
| --- | --- |
| A circle: teacher, age, description, drawing | `content/cercuri.json` (`nume` is the display name, `oferta` the name in the official offer) |
| Addresses, coordinates, building text | `content/locuri.json` |
| Areas | `content/domenii.json` |
| News | `content/noutati.json` (newest first; `/noutati/<slug>` is generated) |
| Page text and block order | `content/pages/<slug>.json` |
| Menu groups, repeated as footer columns | `content/globals/header.json` |
| The last footer column | `content/globals/footer.json` |
| Projects, in the official menu's groups | `content/pages/proiecte.json` |
| Site name, tagline | `src/utilities/siteMetadata.ts` |
| Colours, type, layout | `src/app/globals.css` (plain CSS; Tailwind is not imported) |

`/cercuri/<circle>`, `/cercuri/<town>` and `/noutati/<slug>` come from `src/app/cercuri/[cerc]/page.tsx` and `src/app/noutati/[stire]/page.tsx`.

## Content shapes that worked

- Page: `{"id", "slug", "title", "_status": "published", "hero": {"type": "none"}, "layout": [{"blockType": "antet", ...}], "meta": {"title", "description"}}`.
- Block types: `erou`, `antet`, `pasi`, `domenii`, `cercuri`, `localitati`, `citat`, `stiri`, `text`, `fapte`, `istoric`, `case`, `proiecte`, `profesori`. Their fields are the prop types in `src/blocks/palat.tsx`. An unknown type fails the build in `src/blocks/RenderBlocks.tsx`.
- Text is plain strings with `**bold**` and `[label](url)`, drawn by `T` in `src/palat/Text.tsx`. This avoids Lexical JSON.
- A gap: `"lipsa"` on a `fapte` row or `text` block draws a dashed "De completat" box.
- Header and footer keep the original `{"$ref": "pages/N"}` links, so a removed page still fails the build. Menu links to a section (`/proiecte#red`) are plain addresses; `menucheck.mjs` checks that the anchor exists.
- Lists used by several pages (circles, places) are flat JSON imported in `src/palat/date.ts`, with types there.

## Build and publish

- `scripts/webdev ship "message"` commits with only that message. When a trailer is required, run `git commit` first and then `scripts/webdev ship`.
- The first publish waited for the certificate and then succeeded.
- `npx tsc --noEmit` stays at 16 errors. The error text reorders between runs, so compare file, line and code, not whole lines.

## Reusable

- `src/palat/Desen.tsx`: drawings of activity objects on a 200 x 200 grid (guitar, bulb, compass, masks, judo jacket, handball goal and others).
- `src/palat/Lant.tsx`: paper chain of linked figures, the site's motif.
- `src/palat/Card.tsx`: the one card. `scund` puts the drawing beside the text on phones, so 39 cards stay short.
- `src/Header/Component.client.tsx`: bar with disclosure groups that becomes a phone menu; passes the shared menu test.
- `src/palat/Cautator.tsx`: list with two filters kept in the address (`?loc=&domeniu=`). The full list is in the exported HTML, so it works without JavaScript.
- `Lipsa` in `src/palat/Text.tsx`: the marked placeholder.

## What the instructions should have said

- That `not-found.tsx` must sit at `src/app/` for the exported 404.
- That blocks may take plain strings; Lexical is needed only for the original blocks.
- To take screenshots at 768 and 1024 px as well.
- Which original components may be deleted when unused. The original blocks and Payload files remain in `src/`, unused by this site.

## Sources

- All text comes from public pages and PDFs on https://www.palatulcopiilorbacau.ro, read on 22 December 2026. Main ones: the enrolment page 2026-2027 and its form; the institutional development project 2025-2029 (history, buildings, pupil numbers); the pages of each circle; the project pages.
- No photograph is used. All pictures are SVG drawn for this site. The five-figure logo is a redrawing, not the original file. `public/og.png` was rendered from the same drawings.
- Fonts: League Spartan and Andika, from Google Fonts through `next/font`.
- The Google Maps links are searches built from the addresses. They were not opened.

## Added by the check

What a crawl and an overflow test do not find; each was found by reading the pages against the saved sources.

- **Tidied names against an instruction to copy names.** The site told parents to write the circle's exact name on the form, but 13 display names were rewritten ("Pictură și desen" for "Pictură / Desen"). Now each circle page has a "Denumirea din ofertă" row from `oferta`. When a source says a name must be copied exactly, keep the original string as its own field.
- **A placeholder the source could fill.** The contact page gives the Facebook page only by name, but the project pages link to its posts, so the address was in the saved HTML. Search all downloaded pages for `facebook.com/`, `instagram.com/` and `maps` before reporting a contact detail as missing.
- **An unsupported detail.** "În centrul orașului" had no source and was removed. For each adjective or place detail in the copy, search the saved sources for it.
- **A caveat shown on one page only.** The unconfirmed Moinești address had its note on Contact and Despre, not on the home list or circle pages. `nota` in `content/locuri.json` is now used in all four places.
- **"Same circle" was matched by drawing**, so Pictură and Pictură de șevalet were called the same. The heading now says "Cercuri asemănătoare".
- Year and hour ranges broke after the dash on phones ("2026–" / "2027"). `tipo()` now keeps them together, also inside `Lipsa`.
- The eTwinning School 2024-2025 title is stated only in the header image of the official site, not in any text. Look at the header image, not only the HTML.
- Useful order: crawl the live sitemap, screenshot, then compare `content/*.json` with the sources. The third step found nearly everything.

## Open placeholders

- Timetable for 2026-2027 (the last one published is for 2021-2022).
- Addresses of the clubs in Onești and Târgu Ocna; confirmation of the one in Moinești, found only in an older text.
- Friday hours of the secretariat: the official page gives two different closing times.
- Photographs of the buildings and rooms, without recognisable children.
- Age limits for most circles.
- Descriptions for 13 circles: Dans modern, Educație rutieră, Handbal 1, Judo, Muzică folk, Pictură de șevalet and Teatru (Bacău); Atelierul fanteziei and Sculptură (Buhuși); Muzică și dansuri populare and Protecția mediului (Moinești); Muzică vocal-instrumentală (Onești); Pictură (Târgu Ocna).
- To confirm: Informatică and Canto are in the official menu but not in the 2026-2027 offer. Some descriptions were written by earlier coordinators.

## Second pass: menu

### Original menu (22 December 2026)

25 items on six lines of the bar, the first nine in alphabetical order. Items after a colon are in that item's dropdown.

1. Blog
2. Cercurile Palatului Copiilor Bacau
   - Bacău: Artă decorativă; Artă textilă / Design vestimentar; Chitară / pian; Cultură şi civilizaţie engleză; Dans modern; Educație plastică/pictură; Educaţie rutieră/Karting; Electrotehnică; Handbal 1; Handbal 2; Informatică; Judo 1; Judo 2; Muzică populară; Muzică uşoară şi folk (> Canto, Chitară / pian); Pictură / desen; Protecţia mediului – Ecologie; Redacţie presă/Radio/TV; Sanitarii pricepuţi (> Move on a new green planet! Robotics and STEAM)
   - Buhuşi: Atelierul fanteziei; Electrotehnică; Muzică populară; Sculptură; Teatru
   - Comăneşti: Cenaclu literar; Dans modern; Muzică vocal-instrumentală; Orientare turistica
   - Moineşti: Dans modern; Muzică folk; Muzică populară; Pictură / Desen; Protecția Mediului-Ecologie
   - Oneşti: Dans modern; Design vestimentar; Muzică vocal-instrumentală; Pictură / Desen; Protecția mediului / Ecologie
   - Tg. Ocna: Electrotehnică; Karting; Muzică folk; Pictură / Desen; Protecția mediului / Ecologie
3. CERERE DE ÎNSCRIERE 2026 – 2027
4. Home
5. Hotarâri ale Consiliului de Administrație
6. Informații de interes public
7. Politica “Cookies”
8. Politica de Confidentialitate
9. Presa despre noi
10. Profesori Bacău: Alina Elena Drăghici; Andreea Mihaela Bezărău; Claudiu Filip; Constantin Narcis Ostahie; Cristian Bandi; Dorin Mihail Cruceanu; Emma Camelia Grecia; Eugen Diac; Geanina Elena Gugleș; Laura Candet; Laura Huiban; Laura Magdalena Dumitru; Nicoleta Olaru; Petrică Radu
11. Profesori Buhuși: Maria Vlad; Nicolae Dorinel Livadă; Popa Petrică; Stefan Zaharia; Vasile Ciprian Bejenaru
12. Profesori Comănești: Alexandra Elena Mitroiu; Alice Bianca Dima; Elena Țuglea; Gaman George
13. Profesori Moinești: Ana Maria Balan; Găvănaş Pahome Roxana Petronela; Lavinia Petronela Ardeleanu; Marinica Ifrim; Răducanu Vasile
14. Profesori Onești: Adriana Olteanu; Anca Daniela Rotaru; Elena Beatris Pâsoi; Gheorghe Culiuc; Mariana Oșteanu
15. Profesori Târgu Ocna: Alin Dobrea; Elena Lăcrămioara Serea; Irina Calinciuc
16. Proiecte CAERI: Arta refolosirii textilelor – tradiţie şi creativitate; În armonie cu natura; Universul literar în creaţia plastică a copiilor; Voluntar pentru pădure
17. Proiecte europene cu finantare: “Biodiversity conservation – the only path of our survival”; Acreditare Erasmus+; European Patterns – Migration of Birds and People; Intercultural awareness by photography; Joacă și digitalizare într-o școală primitoare; Later is too late: Say NO to obesity now; Reduce, Reuse, Recycle; SHORE – Our Ocean, Our Planet. Explore, Protect, Create; We Can not Change The Whole World, but We Can at Least Make The Change
18. Proiecte europene eTwinning: eTwinners are Global Citizens; Guardians of the Blue Planet; Mystery of the sky; Ring the Rhyme, Break the Spell; Short tales, long tailes; Silent Guests of Deep Waters (S-Guests)
19. Proiecte naționale: Eco – reporteri în acţiune; Meridianele Dansului; Moinesteanca
20. RED (resurse educaționale deschise)
21. Alte proiecte: Așchiuță; Fluturi de zăpada – decembrie 2020; Hai să fim mai selectivi!; Junior Journalists; Parada costumelor de Halloween; Poftim în natură… cu bicicleta!; PRACTIC – Curios și motivat I; PRACTIC – Curios și motivat II; Scenete de Craciun – decembrie 2020
22. Calitate: Proceduri/documente
23. Contact
24. Orar
25. Posturi vacante

### New menu

- Noutăți
- Cercuri: Toate cercurile; Bacău; Buhuși; Comănești; Moinești; Onești; Târgu Ocna; Orar
- Instituția: Despre noi; Hotărâri ale Consiliului de Administrație (official); Informații de interes public; Presa despre noi (official); Calitate: proceduri și documente (official); Posturi vacante (official)
- Profesori: one entry per town
- Proiecte: Proiecte CAERI; Proiecte europene cu finanțare; Proiecte europene eTwinning; Proiecte naționale; RED (resurse educaționale deschise); Alte proiecte
- Contact
- Cerere de înscriere (the one button)

The order follows the original's. The footer has the same groups as columns, read from the same file.

### Where each original item went

| Original | New address |
| --- | --- |
| Blog | `/noutati`; the posts themselves are filed under "Noutăți" on the official site |
| Cercurile Palatului Copiilor Bacău | `/cercuri` |
| The six towns | `/cercuri/<town>`: circles, house, address. The third level of the menu is this page, so no panel holds more than eight links |
| Every circle in the 2026-2027 offer | `/cercuri/<circle>`, from its town's page and from the finder |
| Judo 1, Muzică ușoară și folk, Educație plastică/pictură, Educație rutieră/Karting (Bacău) | merged into the circle of the current offer: Judo, Muzică folk, Pictură de șevalet, Educație rutieră |
| Informatică (Bacău), Muzică vocal-instrumentală (Comănești), Dans modern (Onești) | not in the offer; linked to the official page from the town's page |
| Judo 2, Canto, Chitară / pian (twice) | not in the offer and their official pages are empty; named without a link on `/cercuri/bacau` |
| Move on a new green planet! Robotics and STEAM | a project under Sanitarii pricepuți; now in `/proiecte#etwinning`, with a link to the official page |
| Cerere de înscriere 2026 – 2027 | `/inscriere` |
| Home | the logo, and "Prima pagină" in the footer |
| Hotărâri ale CA, Presa despre noi, Calitate > Proceduri/documente, Posturi vacante | links to the official pages, marked with an arrow |
| Calitate | its page only links two documents (Viziune, Misiune); linked from `/documente` |
| Informații de interes public | `/documente` |
| Politica "Cookies" | official page, from the footer and `/confidentialitate` |
| Politica de confidențialitate | `/confidentialitate`, which links to the official text |
| Profesori <town> (six items) | `/profesori#<town>`: the teachers in the offer, their circles, and a link to the official page where that page has content |
| Teachers in the official menu but not in the offer | named under their town on `/profesori`; linked only when the page has content |
| The project groups and every project | `/proiecte#caeri`, `#europene`, `#etwinning`, `#nationale`, `#red`, `#alte`, each with a link to its official page |
| În armonie cu natura, Universul literar în creația plastică a copiilor, Așchiuță | listed with a "De completat" note; their official pages are empty |
| Contact | `/contact` |
| Orar | `/cercuri#orar`, with a link to the official page |

### What cost time

- **A menu item is not proof of a page.** Many official pages behind the menu load normally and have no text: about half of the teachers, several circles, three projects, and all parent pages. Fetch each one and measure the text inside `entry-content` before linking to it, and look for embedded films: two project pages have only those.
- A page address may not match its title (a teacher's page can carry a predecessor's name in the address, "Moineșteanca" is at `parada-costumelor-de-halloween`). Take addresses from the menu's links, never from the title.
- The saved menu can be read offline: load the saved HTML in Playwright with scripts removed and walk `ul > li > a`.

## Second pass: style

- First screen: headline, one sentence, one button and the five figures of the logo, large. Before: 14 labelled discs in six colours. Width of the drawing is tied to the window's height, so the feet stay on screen on short laptops.
- Removed: discs and rim text, hero animation, yellow and blue bands, bubble map, drawings at the top of general pages, pill buttons, special rows for areas, news and houses. All their text is kept.
- One card (`src/palat/Card.tsx`), one button shape in two versions, 8 px corners, `--pal` as the only tint. Drawings sit on one flat blue; the other logo colours appear only in the paper chain.
- Circle pages showed up to 16 neighbours; now four, and a button to the town's page.
- Drawings made for discs of several colours all worked on the one blue. Check this before redrawing.
- At 1024 px the bar with seven items needed tighter spacing and a no-wrap button. Test the exact breakpoint width.
- A footer with one column per menu group leaves no room for an e-mail address in the same row. The address now has its own row.

## Fixes after the independent check, 22 December 2026

- The home page gave 1 September 2026 as the start of "înscrierile". The official poster has two steps: online pre-enrolment 1 July to 31 August, enrolment in person from 1 September. The home page now says both, like `/inscriere` and `/noutati`.
- The number of courses on the first screen names the 2026–2027 offer.
