# blaustern

Redesign prototype for S.C. Blaustern Impex S.R.L., importer and distributor of glass, flooring and natural stone, Bucharest.
Source: https://blaustern.ro/ (Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (company text under "Despre Blaustern Impex", other materials under "Tot de la noi") |
| Geamuri: Decorativ, Gravat cu acid, Bloc de sticlă, Sticlă serigrafiată, Geam armat | One page each under `/geamuri/` |
| Geamuri: Laminat, Float, Reflexiv, Low-E (one sentence and one picture each) | Complete on `/geamuri`, each with its own address (`#laminat`, `#float`, ...) |
| Text about silvered and aluminium mirrors on the Geamuri page | `/geamuri/oglinzi`, added to the menu |
| Parchet: Bambus, Laminat | `/parchet#bambus`, `/parchet#laminat` |
| Piatra Naturala: Granit, Travertin, Marmura, Limestone, Onyx, Cristal, Mineral | One page each under `/piatra-naturala/` |
| Joburi | `/joburi` |
| Contact, with the company data | `/contact` (the highlighted button of the bar) |
| Search box | `/modele`: every model by code, name or colour; also a form on the home page |
| Romanian and English flags | Romanian only: the product texts exist only in Romanian |

## Open placeholders

- Photos: etched glass, glass blocks (with sizes), mirrors.
- Opening hours, warehouse address, place where samples can be seen.

## Questions for the company

- Do these numbers and addresses still apply: glass 0726 300 108, flooring and stone 0726 300 012, jobs 021 318 81 73, `comercial@blaustern.ro` for stone?
- Is the registered office also the sales and warehouse address?
- Which of the listed models and codes are in stock?
- 23 photos of frosted decorative glass have no model name; the prototype describes the pattern ("Mat, bambus"). What are they called? Do they belong to the etched range?
- Are insulation, tiles and wall tiles still sold, and by which department?
- Are the partner countries, the markets and the "over 10 years" of team experience still right?
- Fire resistance class of the wired glass?
- Is duplex glass a product of its own or another name for laminated glass? The glass page only mentions it.
- Can larger photos and the original logo file be sent?
- Which jobs are open now?

## Decisions

- All models are in `content/globals/catalog.json`; pages, the enlarged view and the search read them from there. Photos are linked from blaustern.ro, one record each in `content/media/`. Models without a photo are listed by name.
- The company's captions are shortened, with diacritics; the names of minerals are translated.
- The photos are 100 to 600 px wide, so the first screen is three samples side by side at about their own size, never one stretched photo.
- Colours: the indigo and light blue of the logo. The star and the name are redrawn from the published banner.
- The enlarged view of a model has a link that writes the e-mail with the model name to the right department.

## Notes for the next site

- A catalogue with codes gains from one search page; "g154", "G 154" and "g-154" must find the same model.
- Give every model its own `id`, so a search result opens the page at the model.
- Two models can share a name ("Răsărit", "Flori de gheață"): the second address gets "-2", so ids stay unique.
- A code printed along the edge of a photo is cut in half by a centred crop: set `object-position`.
- `serve.mjs` on a fixed port can meet another site: take a free one from the system and check the title.
