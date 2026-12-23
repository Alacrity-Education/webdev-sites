# kajoni

Biblioteca Județeană „Kájoni János” Harghita / Kájoni János Megyei Könyvtár, Miercurea Ciuc. Existing
website: https://biblioteca.judetulharghita.ro/ (Romanian) and https://konyvtar.hargitamegye.ro/hu
(Hungarian). Read on 22 December 2026. The English version is not remade.

## Original menu and where each item went

| Original (RO / HU) | Here |
| --- | --- |
| Actualități: Evenimente recomandate; Știri, anunțuri | Actualități, two sections; 8 posts in both languages |
| Despre bibliotecă: Prezentare; Statistica de bibliotecă | Despre bibliotecă |
| Secții (6 sections) | Secții, one section each; hours also on Program |
| Istoria bibliotecilor și a lecturii | Own page |
| Helyismereti évfordulók naptára (HU only) | Biblioteca electronică, external link |
| Servicii gratuite, cu taxă | Servicii |
| Regulament de utilizare; calculatoare | Înscriere și împrumut |
| Eponimul bibliotecii, Kájoni 390 | Own page; the anniversary pages are external links |
| Informații de interes public | One page, documents linked with their year |
| Carieră, Apariții în presă, Galerie foto, Videoteca | External links in the same group |
| Activitate metodică (4) | Own page with the town libraries; news and statistics external |
| Biblioteca electronică (3 in RO, 7 in HU) | One page; Romanian visitors get the Hungarian-only items too, marked as Hungarian |
| Publicații proprii | One page; texts come from the Hungarian pages |
| Contact: Date de contact, Conducere, Colectiv, Parteneri | Contact |
| Sitemap | The footer repeats all groups |
| PROGRAM and PROGRAMUL SECȚIILOR (side panel) | Highlighted button, page Program, first section of the home page |
| Întreabă bibliotecarul (form) | Link to the official form |

## Sources used

- Hours: the notice of 3 September 2026 (Monday to Friday 8–18 from 7 September). On ordinary Thursdays and Fridays "open now" also asks visitors to phone first.
- Holiday hours: the poster of 18 December 2026.
- Tariffs: decision 420/2022 (for 2023).
- Readers: the 2025 statistics, 4,472 active users.
- Stock: 190,000, from the presentation page.
- Local collections from the two old libraries: each language follows its page.
- Predecessor: 1948–1950, from the history page.
- Bindery: basement.

## Questions for the library

- Which hours apply on Thursdays and Fridays, and on 1, 6 and 7 January 2027?
- On which floor is the bindery?
- Which tariffs apply in 2026?
- Can the library send the budget and the activity reports for 2024 and 2025?
- Is there a step-free entrance, a lift and parking?

## For the next site

- The catalogue form is a plain GET form, so a static page can offer a working search that opens the results on the official website: see `src/components/Catalog.tsx`. Look at the `method` of a search form before replacing it with a link.
- Read both language versions of an official website: the 2025 statistics are on the Hungarian pages.
- `parts/SiteMenu.tsx` still needs the `/hu` fix in `at()`. Panels with headings can be a grid with one column per group: `data-groups` in `SiteMenu.tsx` and `site-menu.css`.
- Six Hungarian labels with a button and a language switch need a 1380 px breakpoint.
- Announced hours that equal the usual ones are treated as usual (`dayOn` in `src/lib/dates.ts`), so the table does not call them special.
- The host serves resized photos under `/resized/<folder>/<w>/<h>/<file>`; `500/580` and `1000/1000` are sizes its own pages use.
