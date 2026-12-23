# fundatiasperanta

Fundația de Dezvoltare Locală „Speranța”, Târgu Neamț. Official site: http://fundatiasperanta.ro. Read on 22 December 2026.
Romanian only. No limits for automated reading were set on the site, its news site or fapteverzi.ro.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă |
| Cine suntem? | Cine suntem? > Despre fundație |
| Stiri & Anunturi | Știri & Anunțuri, with a link to the foundation's archive |
| Contact | Contact |
| Sidebar "Categorii": Cataloage produse | Produse și servicii > Cataloage de produse |
| General (Secția Impact Plus) | Produse și servicii > Secția Impact Plus |
| Parteneri | Cine suntem? > Parteneri |
| Proiecte | Proiecte |
| Rapoarte de activitate | Cine suntem? > Rapoarte de activitate |
| Servicii sociale | Servicii sociale |
| Sustine | Susține! (the one highlighted button) |
| Sidebar "Linkuri": Site Fapte Verzi | Produse și servicii > Fapte Verzi (external) |
| Sidebar "Linkuri": Sustine! | Susține! |
| 3,5% and company sponsorship pages (not in the menu) | Susține! |
| Echipa, Publicații and shop pages and the daibau.ro campaign | left out |

The original groups its pages only in the sidebar, so those groups became the dropdowns.

## Questions for the foundation

- Opening hours of the office and of the day centre?
- Day centre: current licence, current co-payment, papers and steps for enrolling?
- Current board and team; current activity of SC „Impuls Art TN” SRL?
- Latest foundation activity reports?
- Form and deadline for the 3.5% redirection, current year?
- Results of the project „A doua migrație”?
- Day centre ages: 18–54 or 16–55? 18–54 is used.
- Are the services free or with a co-payment? The page follows the reports, which show a co-payment from 2018.
- Is "O comunitate implicată…" the mission or the vision? The newest report (2019–2022) is used, also for the list of values.
- Did the first protected unit start in 2007 or 2006? 2007 is used.
- Does „Biodiversitatea” end on 17 July 2022 or 19 June 2022? The report is used.
- „A doua migrație”: what are the parts of the budget? Only the total and the grant are shown.

## Choices

- Protected unit: Impact Plus had the status until 2017; Secția Accept was authorised in April 2025. Both are shown that way.
- Social services for people with disabilities started in 2005, the foundation in 1995. Keep the two dates apart.
- The mobile number of the contact page is not shown.
- No tax limits for company sponsorship are quoted.

## For the next site

- All photos are resized or cropped copies. Product photos came out of the catalogues with `pdfimages -all`: masks are separate files, and pages with one large image can be cropped at full size.
- The activity collage was cut into tiles that show only hands and work. Photos with recognisable beneficiaries, and their testimonials, were left out.
- Alegreya Sans from Google Fonts has only old-style figures (`lining-nums` does nothing), so the zero in a bank account looks like the letter o. Changed to Cabin.
- With seven menu items and a button, the bar needs about 1240 px. The two media queries in `site-menu.css` were moved to that width; the menu test still passes. `menu-test.mjs` does not notice the logo text running under the menu: compare their edges near the width where the bar appears.
- Lists (products, projects, reports, news) are JSON files in `content/`, one per item.

## Fixed after the independent check, 22 December 2026

- `/servicii-sociale` names the sources for the ages and the co-payment; the Biodiversitatea period names both end dates.
- Companies ask for the sponsorship contract by e-mail. The account shown comes from the official 3.5% page.
