# ramina (ramina.ro)

Romanian and English, 8 pages in each language.

## Original menu and where each item went

The menu is one row without groups, so it stays flat, in the same order and with the same labels.

| Original | Here (RO, EN) |
| --- | --- |
| Home (`default.php`) | `/`, `/en` (the name at the left of the bar) |
| Mese și scaune | `/mese-si-scaune`, `/en/tables-and-chairs` |
| Șeminee | `/seminee`, `/en/fireplaces` |
| Paturi | `/paturi`, `/en/beds` |
| Jucării | `/jucarii`, `/en/toys` |
| Alte produse | `/alte-produse`, `/en/other-products`, in four sections: garden, fences, shelves, home |
| Mobilier la comandă | `/mobilier-la-comanda`, `/en/made-to-order-furniture` |
| Contacte | `/contacte`, `/en/contacts` |
| Language link | the language switch, which leads to the same page |
| Order form | not copied: phone, a prepared e-mail and a link to the form |

## Questions for the firm

- Which of these models are made today, and are there newer ones?
- In which unit are the dimensions?
- What are the dimensions of the bunk bed, and of the products shown without any?
- What are the opening hours, prices, lead times and delivery area?
- Which kinds of wood and finishes can customers choose?
- Are there larger photos and a logo file?
- Are the names we gave to the products without a name right? (Foișor, Pergolă, Arcadă, Scară interioară, Etajere de bucătărie, Cărucior de bucătărie, Etajeră și suport pentru reviste, Măsuță pentru pat și taburet, Sfeșnice, Ladă cu capac, Suport pentru sticle, Gărdulețe și taburete, Trenulețe, Camioane.)

## Choices

- The first screen draws six products at one scale, from their published dimensions (`src/drawings/Lineup.tsx`). The photos are at most 400 px wide, too small for a large picture.
- The colours come from the products: the red of the gazebo roof and the colour of pine. The name is set in type.
- The short descriptions under the product names say what the photo shows.
- All photos are linked over `https://`. None is copied.
- Several products share a name, so every "Cereți o ofertă" e-mail carries the product and the address of its photo.

## For the next site

- Two languages without a CMS: `src/routes.ts` holds every address in both languages, `src/components/Shell.tsx` is the whole page frame, and the two root layouts are three lines each. `global-not-found.tsx` with `experimental.globalNotFound` gives the 404 page.
- Small photos of mixed shape: a fixed 6/5 box with `object-fit: contain` on pale grey. The `img` must be `position: absolute`, or tall photos stretch the box.
- A label wider than its narrow grid item at the right edge causes sideways scrolling just above a breakpoint. `menu-test.mjs` found it at 1024 px.
