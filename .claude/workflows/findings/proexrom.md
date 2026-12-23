# proexrom (PROEXROM SRL, geotechnical design, Iași)

Official site: https://proexrom.ro/, read on 23 December 2026. Romanian only. Rust, ochre, sand and sky
from the logo, Source Sans 3. First screen: a drawn section through a slope, numbered like the list under it.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | the logo, `/` |
| Despre noi | `/despre-noi` |
| Lucrari: Drenuri Electropneumatice, Drenuri Sifon, CHANCE | "Lucrări" dropdown, same three pages at the same addresses; new first link `/lucrari`, a list of all works |
| Servicii: Consultanță și asistență, Monitorizare | "Servicii" dropdown, `/servicii/consultanta`, `/servicii/monitorizare` |
| Tehnologii: Drenuri Electropneumatice, Drenuri Sifon, CHANCE | "Tehnologii" dropdown, same three addresses |
| Laborator Geotehnic, GEO5, Contact | same names and order |

## Questions for the firm

- Street address and opening hours? (Placeholder on `/contact`.)
- Which laboratory authorisation is valid now, and until when?
- Which ISO certificates and which road design attestation are valid now?
- Current team size, and the number of studies to date?
- Are the three technologies still held exclusively for Romania?
- Does the firm sell GEO5 licences, and at which prices?
- Year of each work? Town of the "Renaissance" housing complex?

## Choices

- Certificates: one past-tense sentence without editions, and a request to ask for the valid ones.
- Team size, number of studies and the exclusivity contracts: tied to the first 12 years or in the past tense, since their present state is a question above.
- Percentages that compare the cost of technologies are left out.
- The price list of GEO5 is linked with its date, not copied.
- Only the general contacts are shown.
- The drawing is a schematic, not a real site; it says so in the caption. It shows what the technology pages describe.

## For the next site

- `content/works/`: one file per work, used three times (`Works`, `WorkCards`, `WorkIndex` in `src/blocks/Works.tsx`),
  so the home page cannot contradict the inner page.
- Photos of different shapes in one row: `flex-grow` equal to width/height gives equal heights without cropping.
- WordPress thumbnails (`-150x150`) usually have the original beside them: remove the suffix.
- `Modules` in `src/blocks/Simple.tsx`: long lists of functions in native `<details>`.
