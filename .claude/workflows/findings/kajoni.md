# kajoni

Biblioteca Județeană „Kájoni János” Harghita / Kájoni János Megyei Könyvtár, Miercurea Ciuc. Existing
website: https://biblioteca.judetulharghita.ro/ (Romanian) and https://konyvtar.hargitamegye.ro/hu
(Hungarian). Read on 22 December 2026. No robots rules, no terms page. An English version exists but
is partial; it is not remade.

## Original menu and where each item went

| Original (RO / HU) | Here |
| --- | --- |
| Actualități: Evenimente recomandate; Știri, anunțuri | Actualități, two sections; 8 posts in both languages |
| Despre bibliotecă: Prezentare; Statistica de bibliotecă | Despre bibliotecă |
| Secții (6 sections) | Secții, one section each; hours also on Program |
| Istoria bibliotecilor și a lecturii | Own page |
| Helyismereti évfordulók naptára (HU only, until 2024) | Biblioteca electronică, external link |
| Servicii gratuite, cu taxă | Servicii |
| Regulament de utilizare; calculatoare | Înscriere și împrumut |
| Eponimul bibliotecii, Kájoni 390 | Own page; the anniversary pages are external links |
| Informații de interes public | One page, documents linked with their year |
| Carieră, Apariții în presă, Galerie foto, Videoteca | External links in the same group |
| Activitate metodică (4) | Own page with the town libraries; news and statistics external |
| Biblioteca electronică (3 in RO, 7 in HU) | One page; Romanian visitors get the Hungarian-only items too, marked as Hungarian |
| Publicații proprii | One page; the Romanian originals have covers only, so texts come from the Hungarian pages |
| Contact: Date de contact, Conducere, Colectiv, Parteneri | Contact |
| Sitemap | The footer repeats all groups |
| PROGRAM and PROGRAMUL SECȚIILOR (side panel) | Highlighted button, page Program, first section of the home page |
| Întreabă bibliotecarul (form) | Link to the official form |

## Where sources differ

- Hours. Notice of 3 September 2026: Monday to Friday 8–18 from 7 September; the section page says the same. The box on the official home page, undated: Thursday 8–13, Friday closed, which matches the two holiday weeks. The site shows the dated notice and names the difference.
- Holiday hours are only in the poster of 18 December 2026. It does not mention 1 January.
- Tariffs: the scan of decision 420/2022 (for 2023) says 25 lei per hour for other binding work; the web page says 20 lei. The decision is used. The binding section shows older, lower prices.
- Readers: over 5,000 or 5,200 a year on the presentation pages, over 4,000 in the home teaser. The site uses the 2025 statistics: 4,472 active users.
- Stock: 190,000 on the presentation page, 200,000 in the home teaser. The first is used.
- Local collections from the two old libraries: 15,000 (RO), 15,500 (HU). Each language follows its page.
- Predecessor: founded in 1950 (presentation) or 1948–1950 (history page). The second is used.

- Bindery: the Romanian hours page says second floor; the Hungarian one and the bindery page say basement. The site says basement and notes the difference.
- On ordinary Thursdays and Fridays "open now" also asks visitors to phone first, because the hours are disputed.

## Open placeholders

- Confirmation of Thursday and Friday hours; hours on 1, 6 and 7 January 2027.
- Tariffs valid in 2026.
- Budget; activity reports for 2024 and 2025.
- Step-free entrance, lift, parking.

## For the next site

- The catalogue form is a plain GET form, so a static page can offer a working search that opens the results on the official website: see `src/components/Catalog.tsx`. Look at the `method` of a search form before replacing it with a link.
- The two language versions of an official website can hold different facts. The 2025 statistics are only in Hungarian.
- `parts/SiteMenu.tsx` still needs the `/hu` fix in `at()`. Panels with headings can be a grid with one column per group: `data-groups` in `SiteMenu.tsx` and `site-menu.css`.
- Six Hungarian labels with a button and a language switch need a 1380 px breakpoint.
- Announced hours that equal the usual ones are treated as usual (`dayOn` in `src/lib/dates.ts`), so the table does not call them special.
- The host serves resized photos under `/resized/<folder>/<w>/<h>/<file>`; `500/580` and `1000/1000` are sizes its own pages use.
