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

## Where official pages disagree

- Seat: Str. Tache Ionescu 11 in the statute of 2025, Calea Griviței 21 on the undated contact page. The statute is used; `/contact` shows both.
- Telephone: the contact page has two numbers, the home page a third. The contact page is used; `/contact` shows all.
- Dues: 200 lei (minutes of 2 December 2025); the older form has 120 lei, 1 200 lei for legal entities, and enrolment fees. 200 lei is used and the form's sums are shown as older.
- General assembly of 2025: convened for 25 November, minutes dated 2 December. The minutes are used. They count 33 members present; the split they give (26 and 6) adds up to 32, so only the total is shown.
- Day of the 2022 message: the page says Wednesday 24 November, the convocation of 2023 says 23 November. Only the month is shown.
- Objectives and membership conditions: the statute of 2025 replaces the shorter undated pages.
- REL category 9 is printed with codes 10A to 10Z; shown as 9A to 9Z, with a note.

## Placeholders

- Date of the next general assembly and of the next conference; Ziua Economiștilor in 2023 to 2026.
- Current enrolment fee, dues for legal entities, bank account.
- Address for visits and post, main telephone number, office hours.
- Adoption date of the statute; list of branches.
- Minutes of the 2023 assembly; awards after 2018; current projects; list of members' books.
- Whether the GAER accreditation is still in use, and the accredited journals.

## For the next site

- The association's journal has its own website, with a 2026 issue. Look for such sites before calling publications old.
- Logos on a white background are often inside programme PDFs: `pdfimages -png`. This emblem was rebuilt from one: clean ellipses, traced letters.
- Photographs can hold facts: the folder in the 2013 gallery gives the date and room of that year's assembly.
- All photos are linked.
- `menu-test.mjs` passes although a three-line name runs into the "Închide" button at 320 px: look at its 320 px screenshot.
