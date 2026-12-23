# faur

Redesign prototype for FAUR SA, heavy machine builder in Bucharest. Source: https://faur.ro/ (Romanian and English), read on 23 December 2026.
`robots.txt` allows the pages, `/AGA/`, `/documente/` and `/video/`, and closes `/images/`, `/media/` and `/templates/`.

## Original menu and where each item went

The original has a small bar (Acasă, Calitate, Dotare tehnică, Noutăți, AGA, Contact, Sitemap) and a main bar of seven groups. Here the small bar
and "Profilul companiei" form the first group, "Compania"; the six product groups keep their order and names.

| Original | Here (Romanian address; English pages mirror it) |
| --- | --- |
| Acasa, Profilul companiei | `/`, `/profilul-companiei` |
| Dotare tehnica | `/dotare-tehnica` |
| Calitate; footer "Protectia mediului" | `/calitate`, `/calitate#mediu` |
| Noutati | `/noutati` (A380, LDH 450 CP, list of machine tools) |
| AGA | `/aga`: links to the company's own files, newest first, and to the full archive |
| Foto/Video | `/foto-video` |
| Confectii metalice | `/confectii-metalice` |
| Metalurgie: furnale, reductoare, siderurgie | `/confectii-metalice/metalurgie` (`#furnale`, `#reductoare`, `#siderurgie`) |
| Fabrici ciment: six items | `/confectii-metalice/fabrici-de-ciment` (one section each) |
| Subansamble: five items | `/confectii-metalice/subansamble` |
| Chimie&Petrochimie: three items | `/confectii-metalice/chimie-petrochimie` |
| Energie: two items | `/confectii-metalice/energie` |
| Constructii metalice: carcase, cuplaj, utilaje complexe, zahar | `/constructii-metalice` (`#carcase`, `#motoare`, `#cuplaj`, `#zahar`) |
| Piese forjate/turnate: seven items | `/piese-forjate-turnate` |
| Cardane si Locomotive: eight items | `/cardane-si-locomotive` |
| Motoare termice: eight items | `/motoare-termice` |
| Acoperiri metalice | `/acoperiri-metalice` |
| Sitemap | the footer lists every page |
| Footer "Descarca prezentarea" (.pps) | link on `/foto-video` |
| Contact | `/contact`; the form is linked, not copied |

## Questions for the company

- Opening hours, and the person or address for requests for offers?
- Which certificates and permits are in force (ISO 9001, ISO 14001, welding, AFER, ISCIR, CNCAN)?
- Which products and coating services are offered today?
- Current staff, export share and customers that may be named? The pages use the 2014 export share and a customer list from about 2010.
- Original logo file and photos of the products? The name is set as text.
- Heat treatment furnace: which inner size applies? The site shows 10.000 x 6000 x 5500 mm.
- Crankshaft grinding: up to which length? The site shows 2500 mm.
- Values left out until confirmed: height of the 100 tf crane, size of the membrane station, thickness limits for shell rolling by an outside firm,
  height of the Ø 6800 mm wind rotor and of the Francis spiral case, size of the converter tank, mass of vertical mill rollers, mass of the generator set
  housing, length of the heat treatment furnace made as a product, output of the rotary kiln.
- Locomotive engines: is the first make in the list Maybach?
- Are the 450 HP locomotive and the machine tools of July 2011 still for sale?

## Choices

- Photos: four pictures from the company's own presentation (`/video/faur-prezentare.pps`), cropped and converted. Nothing from `/images/` is linked,
  copied or requested. The tram photo is cropped so that no number plate shows.
- Colours come from the locomotive in the first photo: violet, with the yellow of its front. The chevrons of that front are the only motif.
- Sizes are drawn to scale from the published figures (`src/blocks/Scale.tsx`): boxes for overall sizes, beside a person of 1.75 m.
- "MB", "KVSR", "C 280", steel grades and series numbers stay as published.

## For the next site

- `src/blocks/Scale.tsx` needs only `w`, `h` in metres and two pixel lengths of a metre (wide, phone): a picture for a maker of large parts without photos.
- Two languages from one structure: a small script with `ro||en` strings wrote both sets of JSON files, so ids, order and figures cannot differ.
- A `.pps` or `.ppt` holds its JPEG files unchanged: search for `FF D8 FF`, and take the length from the record header before it.
- Seven groups with long names, a language link and a button fit in one bar from 1340 px in a condensed cut. `menu-test.mjs` passes at 1440 px although the
  bar overflows by a few pixels: measure `scrollWidth` at every width from the breakpoint to 1536 px, in each language.
