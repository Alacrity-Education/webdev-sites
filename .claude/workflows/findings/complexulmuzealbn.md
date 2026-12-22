# complexulmuzealbn: findings

Site: https://complexulmuzealbn.webdev.alacrity.ro, branch `site/complexulmuzealbn`. Checked on 22 December 2026.

## Read this first

- The institution moved to a new official site, https://cmbn.ro, on 2 June 2026 (announced on the old site's agenda). The brief names only complexulmuzealbn.ro, which is no longer updated.
- `https://cmbn.ro/robots.txt` disallows Claude agents. Nothing from it is used here: the site only links to its front page, https://cmbn.ro/. The first version also linked to `/tarife/`, `/events/` and `/informatii-de-interes-public/`; no page of the old site gives those addresses and an agent may not test them, so they were removed. Current ticket prices, 2026 events and any location added since are therefore missing. Get them from the institution, not from an agent.
- Read `robots.txt` of **every** source site before opening it, in its own request before the home page. complexulmuzealbn.ro asks for 10 seconds between requests; cmbn.ro refuses Claude agents. Fetching both in one command means the page is already fetched when you see the rule.
- Do not set a browser User-Agent (`Mozilla/5.0`) on curl or scripts for sites that are not our own prototypes. Keep the tool's default, so that a site that refuses automated clients can do so, and treat a 403 as final. (Not needed for our own webdev.alacrity.ro addresses.)
- complexulmuzealbn.ro allows access with `Crawl-delay: 10`. Around 45 pages and 120 images take over 25 minutes at that pace. Start the image downloads in the background as soon as you know the URLs, then write content while they run.
- **Read each source page to the end.** On the old site every museum page ends with a "Locație" block (street, number, phone) and every page has a "Programul de vizitare" block in the sidebar. The first build missed both, so it published "address not available" for nine places and "closing day to be confirmed" for the village museums. The sidebar says: village museums are closed on Monday and Tuesday. Before writing "the site does not say", search all saved pages, e.g. `grep -rn -A8 'Locație' <folder>` and `grep -rhn 'luni' <folder> | sort | uniq -c`.
- The same source contradicts itself. Reteag: "Locație" says Strada Principală 36, the introduction says number 24. Posmuș: the contact page says closed on Monday, the sidebar rule for villages adds Tuesday. The site shows one value and says what to confirm.
- Two addresses on the old contact page, `pesteratausoare.ro` and `centrulgermanbistrita.ro`, no longer carry museum content. Do not link them.

## Where things are

| To change | Edit |
| --- | --- |
| A museum: text, address, phone, hours note, gallery, map pin | `content/locations/NN-<slug>.json` |
| An event | `content/events/*.json` |
| A page | `content/pages/<slug>.json` (block list in `layout`) |
| Menu and footer links | `content/globals/header.json` (both); `footer.json` has only the contact line |
| The menu group and short name of a museum | `group`, `menuName`, `order` in its `content/locations/` file |
| Block fields | `src/site/types.ts`; drawing in `src/site/blocks.tsx` |
| Colours, fonts, spacing | `src/app/globals.css`, `src/app/layout.tsx` (moved out of `(frontend)`, see Traps) |
| Opening hours for the whole network | `src/site/Hours.tsx` and the `seasons` block |
| The "de pe site-ul anterior" label | `src/site/SourceNote.tsx` |

The CMS blocks (`src/blocks`) are not used for drawing. `src/site/data.ts` reads the JSON straight through `src/data/index.ts`.

- A new folder under `content/` (here `locations` and `events`) is a new collection with no configuration. It needs `id`, `slug` and `"_status": "published"`; `{"$ref": "media/12"}` works at any depth.
- Location shape that works: `{id, slug, name, menuName, group, place, map: {x, y, side: "left"|"right"|"top", ly?, second?}, lead, address, mapsQuery, phone, phoneNote?, closed, closedNote?, hoursNote?, noHours?, tour?, see: [{title, text}], sections: [{title, body[], image?, quote?, link?, todo?}], gallery: [ref], missing?, image?, imageMissing?, source}`. `missing` draws the marked placeholder; `source` is the page the facts came from. `closed` is the text shown for closing days ("luni și marți"); `noHours: true` hides the network hours where they do not apply (the cave).
- Text block: `{blockType: "text", title?, id?, body?[], items?: [{title, text}], image?, links?: [{label, href}], list?: [{label, href, note?}], source?, todo?}`. `source` prints the label for data from the previous site. `todo` draws a bordered "De completat de instituție" box.
- Events split into upcoming and archive by comparing dates at build time, so a finished event stays "upcoming" until the next publish.

## Reusable components

- `src/site/NetworkMap.tsx` + `countyMap.ts`: a to-scale county map with HTML links as pins. The outline and rivers come from OpenStreetMap; the credit line must stay. `overpass-api.de` returned 502 repeatedly, `overpass.kumi.systems` answered the same query. Labels collide where places are close: fix with `side` and `ly`, and check 375, 1024, 1200 and 1440 px.
- `src/site/Gallery.tsx`: thumbnails and a native `<dialog>` lightbox with arrow keys and Escape. The CSS lays out 2 to 6 photos without gaps; Escape returns focus to the thumbnail.
- `src/site/Card.tsx`: the one card (picture, title, place, text). `src/site/Go.tsx`: a link that marks other sites with an arrow. `src/site/Hours.tsx`: marks the current season in the browser.
- `src/site/Mark.tsx`: the institution's "M" traced from its logo with `potrace`.

## Traps

- `scripts/webdev ship "message"` commits with only that message, without the `Co-Authored-By` line. Commit yourself first (`git commit -m "..." -m "Co-Authored-By: ..."`), then run `scripts/webdev ship` with nothing left to commit. The first commit on this branch lacks the line for this reason.
- The old site's slides are fixed at 980x500 or 1960x1000 and pad narrower photos with black. Look at each one and crop before `node scripts/add-image.mjs`, or half the frame is black. Some have a watermark in the bottom 40 px, or fade to black at the edge (`5` was cropped a second time for this).
- For under a minute after `ship` reports the site live, some requests still get the old HTML, whose CSS, JS and images were just removed: pages without styles, a dead menu, broken images. Wait and check again before looking for a bug.
- When serving `out/` locally, pick a free port and check the page `<title>`. Several sites are built on this machine at once, and a taken port shows you another site.
- When you replace a picture, give the file a new name in `public/images/` and update `filename`, `url`, `width` and `height` in `content/media/`, so no cache serves the old one.
- Paths containing `(frontend)` or `[slug]` need quotes in zsh.
- **The 404 page.** With `layout.tsx` and `not-found.tsx` inside `src/app/(frontend)/`, as on `main`, the dev server shows the site's own 404 page but the published site shows the English Next.js one, without header or footer. Moving `layout.tsx`, `not-found.tsx`, `globals.css` and `css.d.ts` to `src/app/` fixes it. Check with `grep '<title>' out/404.html` after `scripts/webdev build`.
- Deleting the original content leaves many unreachable source files. After removing them, `npx tsc --noEmit` reports 11 errors, all in the original CMS code, instead of the 16 in AGENTS.md.
- `public/_redirects` and `public/_headers` held rules for alacrity.education; both were deleted. The noindex header is not in them.

## Second pass: menu and simple style (22 December 2026)

### Original menu (complexulmuzealbn.ro)

- **Secții muzeale**: 13 museum pages mixed with 10 English duplicates; 4 departments (Artă contemporană, Etnografie - Artă populară, Istorie-Arheologie, Științele naturii)
- **Noutăți**: Agenda culturală (5 latest events), Articole (5), Video (2)
- **Istoric**: one text; six panel entries that all open it
- **Publicații**: Vasile Tolan, Catalog Suspendare, Porțile Transilvaniei, Toate publicațiile
- **Contact**
- Footer only: Informații de interes public (15 subsections), Regulament, Organigrama, Carieră, Programe și strategii, Laborator de restaurare, Raport de activitate, Rapoarte și studii, Suveniruri

### New menu

- **Secții muzeale** `/muzee`: Muzee (5), Case memoriale și literare (5), Case tradiționale și monumente (5), Secțiile Muzeului Bistrița (4)
- **Vizitare** `/vizita`: Program, Adrese și telefoane, Bilete și reguli, Tururi virtuale, Pentru școli
- **Noutăți** `/agenda`: Agenda culturală, Arhiva de evenimente, Articole și video, Noul site oficial (external)
- **Istoric** `/istoric`
- **Publicații** `/publicatii`: Toate publicațiile, Reviste, Albume și cataloage, Laborator de restaurare, Colecții
- **Informații publice** `/informatii-publice`: Toate, Solicitarea de informații, Achiziții și declarații, Anunțuri și angajări, Organizare și rapoarte
- **Contact** `/contact`

### Where each original item went

| Original | Now |
| --- | --- |
| 13 Romanian museum pages | `/muzee/<slug>`, one page each |
| 10 English duplicates | left out: there is no English version here |
| 4 departments | sections of `/muzee/muzeul-bistrita`; their collection cards stay on the old site, linked from each section |
| Agenda, 5 latest events | `/agenda`; the move notice is the link to cmbn.ro. The `/ro/nide/<n>` thumbnail links are dead and were dropped |
| Articole, Video | `/agenda#articole`, links to the two lists. "Anunt - concurs" has no text; it is only reachable through the list |
| Istoric and its panel entries | `/istoric` (the entries all opened the same page) |
| Vasile Tolan, Suspendare, Porțile Transilvaniei | `/publicatii#albume`, each linked to its document |
| Toate publicațiile | button on `/publicatii`, to the old archive |
| Contact, the two e-mail addresses | `/contact` |
| Program de vizitare, Tur virtual (home page only) | `/vizita`, `/vizita#tururi-virtuale` |
| Informații de interes public, Regulament, Organigrama, Carieră, Programe, Rapoarte | `/informatii-publice`, 14 links to the old pages, marked external |
| Buletin informativ, Buget, Bilanțuri contabile, Rapoarte și studii | empty on the old site: named in the placeholder on `/informatii-publice` |
| Laborator de restaurare | `/publicatii#laborator`, with a link to the old page |
| Grădinița de lilieci din Lușca | link in `/agenda#articole` |
| Suveniruri; YouTube and Pinterest icons | dropped: an empty page and links to the services' own front pages |
| Twitter | dropped, not checked |

"Vizitare" is the one group the original menu does not have: hours, addresses and schools had no menu entry there. `/despre` and `/cercetare` of the first version became `/istoric` and `/publicatii`; `public/_redirects` sends the old addresses on.

### What was learned

- `src/site/Menu.tsx` and `menu.css` come from the scoaladearteiasi site. Two changes: a group is also current on pages it links to outside its own path (`/scoli` in "Vizitare"), and links go through `Go`. `src/site/getMenu.ts` builds the tree once for header and footer.
- A group made only of sections of one page works as a dropdown if every section has an `id`. `menucheck.mjs` tests those anchors.
- One grouping for menu, home page, `/muzee` and footer. The first version had zones on two pages, themes in a filter and none in the menu.
- A menu bar with seven items and a logo fits at 1024 px only with short gaps (`clamp(0.9rem, 1.9vw, 1.75rem)`). At 320 px the phone button fell under the logo until logo and name got smaller.
- The old site's exterior photos are 980x500 at source, without a larger original. The home photo is therefore held to the page width (1216 px), not to the full screen.
- White title over a white church: axe does not measure text on photographs. Hide the text, screenshot its box and compute the contrast from the pixels. The first gradient failed at the end of the first line.
- A label repeated in every block needs its own component, or its wording drifts.

### Simplified

One photograph instead of map, lead and two buttons on the first screen, map below it, joined with the list of places; one font family (Grenze removed); white pages with one pale band (hours) and a navy header and footer; yellow as the only accent, crimson removed; one card, two buttons, one corner radius; quiet placeholders. Removed: theme filter on `/muzee`, map on every museum page (three nearest museums stay, as cards), preview on hovering a pin, river animation. The facts from the old `/muzee` rows are on `/vizita` and on each museum page.

## What the brief or AGENTS.md should have said

- To check whether the organisation has moved, and to read its latest news item first.
- That `ship` does not add the commit trailer.
- That the 404 page has to be checked on the published site, not on the dev server.
- Which contact details to skip: the old contact page lists staff mobiles and personal e-mails. Only landlines and the two institutional addresses are used; the other museums show the central number, which `CENTRAL` in `src/site/blocks.tsx` labels "sediul central".

## Open placeholders

- Ticket prices, reductions, free days (the old home page still shows prices from 2019; they are not repeated here); accessibility, parking, toilets.
- Upcoming events; current school offer (the last one found is from 2020 and is dated on the page); school contact.
- Own phone number: Casa Argintarului, Herina, Teleki castle, Monor, Rodna, Spermezeu, Tăușoare cave (the old site gives only staff mobiles). Reteag shows the landline from its own page, which the newer contact page no longer lists.
- Reteag house number: 36 or 24. Tăușoare cave: address and hours. Whether Teleki castle and the Rebreanu house also close on Tuesdays.
- Descriptions of Reverie and ROD #6 (2024): the source has only posters.
- Sângeorz-Băi hours: the network says 10-18 and 9-17, the museum's own site says 9-17 and 8-16. Both are shown.
- Tăușoare cave: description, access, photos. Teleki castle and Casa Argintarului: photos.
- Text for the natural sciences section; status of the history section in Năsăud, announced for 2011.
- Access rules for storage, archive and library; current management and organisation chart.

## Image sources

All photos are the institution's own, cropped and converted to WebP. Number = id in `content/media/`, then the source file name. No photo shows a visitor, a child or an identifiable private person; mannequins and portraits of historical writers do appear. The logo is from the header of https://complexulmuzealbn.ro.

- https://complexulmuzealbn.ro/ro/sectii/casa-saseasca-livezile
  `1` 2_9.jpg, `15` 18-b-374bc4676cd9565494be75d45a982c4c.jpg, `16` 11_10.jpg, `17` 16_2.jpg, `18` 3_10.jpg, `19` 5_7.jpg
- https://complexulmuzealbn.ro/ro/sectii/casa-traditionala-de-pe-vaile-tiblesului-amenajata-si-donata-de-episcopul-macarie-dragoi
  `2` 1-b6021c188349ada2c68126d3b225e930.jpg, `20` 2-a297121c55adeb2fb0903f65a7539cf7.jpg, `21` 4-c0ca1655af62275dcb5cb9b7a51d1aae.jpg, `22` 8-51c0d08b380bc26ca683e631bde2755e.jpg, `23` 10-3cb6f4153400cdc99f268ea9cc2471ec.jpg, `53` 6-38aacaa40c16b02d110d3264184fe2a6.jpg
- https://complexulmuzealbn.ro/ro/sectii/muzeul-graniceresc-nasaudean
  `3` 1_20.jpg, `24` 12_9.jpg, `25` 2_12.jpg, `26` 9_12.jpg, `27` 6_14.jpg, `55` 15_3.jpg
- https://complexulmuzealbn.ro/ro/sectii/muzeul-memorial-liviu-rebreanu
  `4` 1_23.jpg, `28` 10-c-1b026df23130e7eb65b5cd5f12e336d8.jpg, `29` 14-c-1f27ba5a78669fa53c966cd810fcd8b2.jpg, `30` 2_19.jpg, `31` 4_20.jpg, `56` 20_4.jpg, `68` 37.jpg
- https://complexulmuzealbn.ro/ro/sectii/muzeul-memorial-george-cosbuc-cosbuc
  `5` 2_13.jpg, `32` 5_10.jpg, `33` 7_9.jpg, `34` 9-c-9888c601d62cbcb6c87e26a91efa30a0.jpg, `35` 3_13.jpg, `54` 12-c-9c20060eca724cd37992e713018da427.jpg
- https://complexulmuzealbn.ro/ro/sectii/biserica-evanghelica-herina
  `6` 3-f3dd3fd24da378b8d3be895b4917265f.jpg, `11` 5-f94ef3e69ad51b65674e5fed45babbac.jpg, `12` 6-5fb8a4d053f0fa907e580d95f4a9b9b4.jpg, `13` 2-55a2bb446ef4a748b196d1c2cd5901ac.jpg, `14` 1-3c66f214a0949b6336816fe33101d6b9.jpg
- https://complexulmuzealbn.ro/ro/sectii/muzeul-memorial-ion-pop-reteganul-reteag
  `7` 2_17.jpg, `36` 11-c-e4af65c777207e6e8b80ac4f1f439a4b.jpg, `38` 16_7.jpg, `39` 4_18.jpg, `71` 25_2.jpg
- https://macsb.ro/ro
  `8` 5, `48` 7, `49` 6, `50` 3
- https://complexulmuzealbn.ro/ro/sectii/muzeul-mineritului-rodna
  `9` 5_13.jpg, `43` 8-c-d77a423d5c6a1d6f93f0e46fa2c68710.jpg, `44` 13_8.jpg, `57` 17_5.jpg, `70` 24_3.jpg
- https://complexulmuzealbn.ro/ro/sectii/muzeul-literar-teodor-tanco-monor
  `10` 5_11.jpg, `45` 7_11.jpg, `46` 10_10.jpg, `47` 3_14.jpg
- https://complexulmuzealbn.ro/ro/sectii/muzeul-cuibul-visurilor-maieru
  `40` 12_8.jpg, `41` 6_10.jpg, `42` 9_10.jpg, `51` 19_0.jpg, `52` 16_3.jpg
- https://complexulmuzealbn.ro/ro/sectii/istorie-arheologie/viata-economica-si-culturala-secolele-xv-xviii
  `58` 4_1.jpg, `63` 1_4.jpg, `64` 8_0.jpg, `65` 10_0.jpg
- https://complexulmuzealbn.ro/ro/sectii/istorie-arheologie/colonizarea-germana
  `59` 1-b-0b8a53d76dfb417fcd50f6d26dbd4998.jpg
- https://complexulmuzealbn.ro/ro/sectii/etnografie-arta-populara/costume-populare
  `60` 8_17.jpg, `62` 1_30.jpg
- https://complexulmuzealbn.ro/ro/sectii/arta-contemporana/sculptura-lemn
  `61` 5_17.jpg, `66` 1_24.jpg
- https://complexulmuzealbn.ro/ro/sectii/stiintele-naturii
  `67` th-stiintele-naturii-2.jpg
