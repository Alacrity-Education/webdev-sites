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

- The questions and answers on `/informatii-utile` are word for word those of the official page. Only diacritics, seven typing errors and the wording of one heading were changed. A script compared both texts.
- Two quotations come from the brochure, with the page number. Rights come from the association's methodology (June 2023), the food allowance from its post of 17 October 2020.
- Before going live, the association's medical staff should confirm the text, above all the definition of XDR and the lengths of treatment.

## Where official pages disagree, or are old

- Names: „Giogica”, „Gheghina”, „Filoftea” on the team page; „Giorgica”, „Gherghina”, „Filofteia” in photo names, the brochure and later announcements. The second forms are used. Diacritics in Vîrtejanu, Nițoi, Răduț and Lică also need confirming.
- Project 4 is „Systemic Involvement” in the menu and „Systematic User Involvement” on its sheet. The sheet is used.
- SCI-TB: the sheet names FDSC as funder, the methodology names Active Citizens Fund România. Both are on the page.
- The sheets of the screening project and of SCI-TB still give partial results, although both projects ended in March 2023. Marked on the pages.
- The home page says that Romania is first in the spread of tuberculosis, without date or source. Left out.
- The story „Georgiana și Vali” calls the first patient Miranda. Kept as published.
- The team page has no date. The figures for members and employees of 2015 are left out.

## Placeholders

- Bank account, tax code and form for donations.
- Day, time, place and sign-up for the support groups. Office hours.
- Contact details of the Oradea and Dolj branches.
- Current amount of the food allowance and the application form.
- Present members of the team. Year of the journalism competition.
- Results of „Implicare civică”, final results of two projects, sheet of the project in Mureș.

## For the next site

- The project pages were single tall pictures. All text was read from them and typed as facts, goals and results (`project` block); the list on `/proiecte` is built from the same files.
- The emblem is traced from the 412 px PNG in four layers (patch, outline, hands, sleeves), 32 KB.
- With seven long menu labels the bar needs 1240 px. Both media queries in `site-menu.css` were raised.
- All 13 pictures are linked. A staff mobile number in old job announcements is left out.

## Independent check, 22 December 2026

- All 14 project sheets, the food allowance pictures, the list of rights, the questions and both stories were compared again with the official pages: no difference in facts.
- The text about the support groups is a shortened version of the article; the page now says so.
- Menu labels go through `nb()` too, so „TB-MDR” and „2014–2015” no longer break on phones.
