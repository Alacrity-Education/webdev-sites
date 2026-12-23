# acdb (Asociația pentru Conservarea Diversității Biologice)

Source: https://www.acdb.ro, read on 22 December 2026. robots.txt allows the pages used. No notice of a new website.
The original has an English version (`/home`), so this site has one too, under `/en`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| CINE SUNTEM: Despre, Echipa, Parteneri, Susține ACDB! | `/despre-noi`, `/echipa-noastra`, `/parteneri`, `/sustine` |
| CE FACEM (the group's own page) | `/ce-facem`, first in the panel |
| CE FACEM, Proiecte ACDB (22 projects) | all 22 in the menu, `/proiecte/<same slug>`. Six more, listed only on the original projects page, are on `/proiecte` |
| CE FACEM, Specii cheie (7) | `/specii-cheie/<same slug>` |
| CE FACEM, Arii protejate; Implică-te! | `/arii-protejate`; `/sustine#voluntariat` |
| CENTRU REABILITARE: Despre, Animal în dificultate, Povești de succes | same addresses as the original |
| CENTRU REABILITARE: Vino voluntar!, Donează hrană! | sections of the Centre page |
| CENTRU REABILITARE: Donează cu PAGO!; Noutăți | external link; `/stiri/centru-reabilitare` |
| BLOG: Noutăți, Recomandări, Rapoarte anuale, Newsletter | `/stiri`, `/stiri/recomandari`, `/stiri/rapoarte-anuale`, `/newsletter` |
| CONTACT | `/contact` |
| Red button SUSȚINE ACDB! and its nine options | highlighted button; nine sections on `/sustine` |
| UK flag | "English" in the bar; leads to the same page in the other language |
| Politica de confidențialitate | external link in the footer |

News titles lead to the full articles on the official website.
English: same groups. Projects, species and areas are one page each, with a section per item. The texts were translated from the
Romanian pages.

## Questions for ACDB

- Which emergency phone number should the Centre show? The official page is linked. Is it the free line 0800 800 778, announced in 2017 with Wildlife Help? The site names it without a link to dial.
- Opening hours of the office and of the Centre; can the Centre be visited?
- Annual reports for 2024 and 2025?
- The current link to the Teaming group for monthly donations?
- Period of eight projects, start date of Wildlife Help, and funder of two (Biodiversitatea și agricultura, LIFE ROsalia)?
- Which IBAN should donors use? The one of the bank transfer page (2026) is shown.
- In which year did the Centre open? 2007 is shown.
- Daily weight gain of bear cubs?
- Which results belong to Wildlife Help?
- Is 25 March the deadline for form 230? It is shown as ACDB's date.

## For the next site

- Dates and funders of projects may be in the news: those of Focus Natura and the end of Wildlife Help are in the 2017
  closing articles. Search the whole news archive.
- `SiteMenu` now draws a three-column panel when an item has groups (`data-wide`, `data-big`), and on phones a group is a
  button that opens its own list. With 22 projects, a flat phone list was too long.
- `ProjectList`, `OnlyCurrent` and `Status` move a project to "Încheiat" by themselves, from today's date in Romania.
- `crawl.mjs` looks for "Site neoficial" and reports the English pages, which say "Unofficial website".
- Two root layouts, `(ro)` and `(en)/en`, with `global-not-found.tsx`.
- Small photos (670 px and similar) are linked. Those over 300 KB that also serve as cards have resized copies.
- The firs on the first screen repeat the steps of the slope in the logo (`public/brazi-2.svg`).
