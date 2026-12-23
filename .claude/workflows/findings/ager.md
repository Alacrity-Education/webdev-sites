# ager

Redesign of AGER, Asociația Generală a Economiștilor din România, Bucharest (https://www.asociatiaeconomistilor.ro/).
Read on 22 December 2026. 23 pages, Romanian only, like the original. Plain CSS, own blocks in `src/blocks/site/blocks.tsx`
(adapted from the apdp site), plus `people`, `steps` and `rel` (codes with a search field).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | logo |
| Despre AGER | `/despre-ager`, first entry of the dropdown |
| Obiective, Statut, Conducere, Membri | `/despre-ager/obiective`, `/statut`, `/conducere`, `/membri` |
| Atribuții conducere (2006) | external link under Conducere, marked as archive |
| Evenimente | `/evenimente`, with a dropdown: adunări generale, Ziua Economiștilor, premii, arhiva |
| Proiecte | `/proiecte` |
| Publicații | `/publicatii`, first entry of the dropdown |
| Revista Economistul | external |
| Revista de Economie Teoretică și Aplicată | `/publicatii/revista-ecta`, from the journal's own site, ectap.ro |
| Articole și studii ale membrilor | `/publicatii/articole-si-studii` |
| Cărți publicate de membri | `/publicatii#carti`, placeholder |
| Clasificarea REL | `/clasificarea-rel`, all 20 categories |
| GAER Procedure System | `/sistemul-gaer`, in the REL dropdown; criteria and full algorithm external |
| Parteneri / Link-uri utile | `/parteneri` |
| Contact | `/contact` |
| Înscrieri (side box) | `/inscriere`, the highlighted button |
| Conference volumes (side box) | `/publicatii/volume` |
| Convocations (home page) | `/evenimente/adunari-generale` |
| Message of 2022, obituary (home page) | `/evenimente/mesaj-2022`, `/despre-ager/gheorghe-zaman` |

## Questions for the association

- Which is the seat: Str. Tache Ionescu 11 or Calea Griviței 21? The statute of 2025 is used; `/contact` shows both.
- Which is the main telephone number? `/contact` shows all the published ones.
- Current enrolment fee, dues for individuals and legal entities, bank account? The site shows 200 lei (2 December 2025).
- On which date was the general assembly of 2025, and how did the members present split? The minutes of 2 December are used, with the total of 33.
- On which day was the 2022 message? Only the month is shown.
- Are the objectives and membership conditions of the 2025 statute the ones to show? They are used here.
- REL category 9: codes 9A to 9Z? They are shown so, with a note.
- Date of the next general assembly and of the next conference; Ziua Economiștilor in 2023 to 2026?
- Address for visits and post, office hours?
- Adoption date of the statute; list of branches?
- Minutes of the 2023 assembly; latest awards; current projects; list of members' books?
- Is the GAER accreditation still in use, and which journals are accredited?

## For the next site

- The association's journal has its own website, with a 2026 issue. Look for such sites.
- Logos on a white background are often inside programme PDFs: `pdfimages -png`. This emblem was rebuilt from one: clean ellipses, traced letters.
- Photographs can hold facts: the folder in the 2013 gallery gives the date and room of that year's assembly.
- All photos are linked.
- `menu-test.mjs` passes although a three-line name runs into the "Închide" button at 320 px: look at its 320 px screenshot.
