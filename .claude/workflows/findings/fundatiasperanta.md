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
| Echipa, Publicații and shop pages and the finished daibau.ro campaign | left out |

The original groups its pages only in the sidebar, so those groups became the dropdowns.

## Open placeholders

- Opening hours of the office and of the day centre
- Day centre: current licence (the published one ran until 2025), current co-payment, papers and steps for enrolling
- Current board and team; current activity of SC „Impuls Art TN” SRL
- Foundation activity reports for 2023, 2024 and 2025
- Form and deadline for the 3.5% redirection, current year
- Results of the project „A doua migrație”

## Where official pages differ

- Protected unit: Impact Plus lost the status in 2017; the 2025 report shows Secția Accept authorised in April 2025. Both are shown that way.
- Day centre ages: 18–54 on "Cine suntem?", 16–55 in the category text. Used 18–54, since later reports call it a centre for adults.
- Cost: one text says the services are free, the reports show a co-payment from 2018. The page follows the reports.
- Mission and vision: the website and the 2017–2018 report call "O comunitate implicată…" the vision; the 2019–2022 report calls it the mission. Used the newest report, also for the list of values. Ask the foundation which one it wants.
- First protected unit: 2007 on the "Secția Impact Plus" page and in the 2019–2022 report, 2006 on fapteverzi.ro. Used 2007.
- Social services for people with disabilities started in 2005, not with the foundation in 1995. Keep the two dates apart.
- The contact page also lists a mobile number. It is left out, because its owner is not stated.
- „Biodiversitatea” ends on 17 July 2022 in the first release and 19 June 2022 in the report. Used the report.
- „A doua migrație”: the parts of the budget do not add up to the total. Only the total and the grant are shown.
- Company tax rules on the sponsorship page date from 2016, so no limits are quoted.

## For the next site

- All photos are resized or cropped copies. Product photos came out of the catalogues with `pdfimages -all`: masks are separate files, and pages with one large image can be cropped at full size.
- The activity collage was cut into tiles that show only hands and work. Photos with recognisable beneficiaries, and their testimonials, were left out.
- Alegreya Sans from Google Fonts has only old-style figures (`lining-nums` does nothing), so the zero in a bank account looks like the letter o. Changed to Cabin.
- With seven menu items and a button, the bar needs about 1240 px. The two media queries in `site-menu.css` were moved to that width; the menu test still passes. `menu-test.mjs` does not notice the logo text running under the menu: compare their edges near the width where the bar appears.
- Lists (products, projects, reports, news) are JSON files in `content/`, one per item.

## Fixed after the independent check, 22 December 2026

- `/servicii-sociale` names the sources for the ages and the co-payment; the Biodiversitatea period names both end dates.
- The sponsorship contract published in 2016 contains an old Bancpost account. It is no longer linked; companies ask for the contract by e-mail. The account shown comes from the official 3.5% page.
