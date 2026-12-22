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
Romanian pages, which are the newer ones.

## Placeholders

- An emergency phone number for the Centre (the official page names individuals, so it is linked instead).
  ACDB announced a free line, 0800 800 778, in 2017 with Wildlife Help. The placeholder names it, without a link to dial, until ACDB confirms it.
- Opening hours of the office and of the Centre, and whether the Centre can be visited.
- Annual reports for 2024 and 2025.
- The current link to the Teaming group for monthly donations.
- Period of eight projects, start date of Wildlife Help, and funder of two (Biodiversitatea și agricultura, LIFE ROsalia).

## Official pages that disagree

- IBAN: the bank transfer page (2026) and the older English page differ. The 2026 one is used.
- Year of the Centre: 2007 on the Romanian pages, 2004 on the English "About us". 2007 is used.
- Daily weight gain of bear cubs: 70 g in Romanian, 700 g in English. Left out.
- Wildlife Help lists the results of Wolflife. Left out.
- The official page gives 25 March as the deadline for form 230. Shown as ACDB's date; to be confirmed.

## For the next site

- A gap on a project page may be filled in the news: the dates and funder of Focus Natura and the end of Wildlife Help were
  only in the 2017 closing articles. Search the whole news archive before leaving a placeholder.
- `SiteMenu` now draws a three-column panel when an item has groups (`data-wide`, `data-big`), and on phones a group is a
  button that opens its own list. With 22 projects, a flat phone list was too long.
- `ProjectList`, `OnlyCurrent` and `Status` move a project to "Încheiat" by themselves, from today's date in Romania.
- `crawl.mjs` looks for "Site neoficial" and reports the English pages, which say "Unofficial website".
- Two root layouts, `(ro)` and `(en)/en`, with `global-not-found.tsx`.
- Small photos (670 px and similar) are linked. Those over 300 KB that also serve as cards have resized copies.
- The firs on the first screen repeat the steps of the slope in the logo (`public/brazi-2.svg`).
