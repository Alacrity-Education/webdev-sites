# asptmr

Redesign of ASPTMR, Asociația pentru Sprijinirea Pacienților cu Tuberculoză Multidrog Rezistentă,
Bucharest (https://asptmr.ro). Read on 22 December 2026. Romanian only, as the original.
26 pages, plain CSS, own blocks in `src/blocks/site/`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | the logo; also in the footer |
| Povești de succes | `/povesti-de-succes` |
| Proiecte | `/proiecte`, first entry of the dropdown („Toate proiectele”) |
| Proiecte > 14 projects | `/proiecte/<slug>`, same order, shorter labels in the menu, full titles on the pages |
| Informatii Utile > Informații utile tb | `/informatii-utile` (questions, brochure, documents) |
| (post about the food allowance) | `/informatii-utile/drepturi`, added to the same dropdown |
| Informatii Utile > Anunțuri | `/anunturi` |
| Informatii Utile > Articole | `/articole`, with the competition page as a section and two stories as pages |
| Despre noi | `/despre-noi` |
| Suport pacienți | `/suport-pacienti` |
| Servicii Integrate (SCI-TB) | external link to the project's platform, as in the original |
| Contact | `/contact` |

## Medical text

- The questions and answers on `/informatii-utile` follow the official page. A script compared both texts.
- Two quotations come from the brochure, with the page number. Rights come from the association's methodology (June 2023), the food allowance from its post of 17 October 2020.
- Before going live, the association's medical staff should confirm the text, above all the definition of XDR and the lengths of treatment.

## Questions for the association

- How are the names Giorgica, Gherghina, Filofteia, Vîrtejanu, Nițoi, Răduț and Lică spelled?
- Is project 4 „Systematic User Involvement”? That name is used.
- Who funds SCI-TB: FDSC, Active Citizens Fund România, or both? Both are on the page.
- What are the final results of the screening project and of SCI-TB? The pages mark the results shown as partial.
- How many members and employees does the association have?
- Bank account, tax code and form for donations?
- Day, time, place and sign-up for the support groups; office hours?
- Contact details of the Oradea and Dolj branches?
- Current amount of the food allowance and the application form?
- Present members of the team; year of the journalism competition?
- Results of „Implicare civică”, final results of two projects, sheet of the project in Mureș?

## For the next site

- The text of the project pages is in pictures. It was typed as facts, goals and results (`project` block); the list on `/proiecte` is built from the same files.
- The emblem is traced from the 412 px PNG in four layers (patch, outline, hands, sleeves), 32 KB.
- With seven long menu labels the bar needs 1240 px. Both media queries in `site-menu.css` were raised.
- All 13 pictures are linked. A staff mobile number in job announcements is left out.

## Independent check, 22 December 2026

- All 14 project sheets, the food allowance pictures, the list of rights, the questions and both stories were compared again with the official pages: no difference in facts.
- The text about the support groups is a shortened version of the article; the page now says so.
- Menu labels go through `nb()` too, so „TB-MDR” and „2014–2015” no longer break on phones.
