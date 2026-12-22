# culturadambovita: Centrul Județean de Cultură Dâmbovița

Source: https://cjcd.ro/, read on 22 December 2026. Romanian only.

## Original menu and where each item went

- Acasă: the logo, and the footer
- Despre noi: Istoric → `/istoric`; Conducere → `/conducere`
- Structura: Cultură Tradițională → `/cultura-traditionala`; „Chindia” → `/orchestra-populara-chindia`; Școala Populară de Arte → `/scoala-populara-de-arte`; „Muntenia” → `/orchestra-simfonica-muntenia`; Comunicare / Strategii → `/comunicare-strategii`
- Informații publice: sections of `/informatii-publice`, except Avertizori → `/avertizori-in-interes-public`, Finanțări → `/finantari-nerambursabile`, and Declarații de avere, which links to the official page. „Concursuri” is about jobs, so it reads „Concursuri de angajare”.
- Revista Armonia → `/revista-armonia`; Contact → `/contact`
- New group „Evenimente”: `/evenimente`, `/mostenirea-vacarestilor`, `/belcanto`, `/programul-anual`

## Open placeholders

School fees, payment dates, enrolment period, where to hand in the form, ages, timetable. Which of the two services each head of service leads. History before 2010. Next edition's rules for „Moștenirea Văcăreștilor”. Belcanto 2026 winners. Programmes for 2026 and 2027. Final programme of Zilele Județului 2026. Conductor and members of „Chindia”, fees for shows on request, season of „Muntenia”. Armonia: PDFs of nr. 1–10, and issues after 2022.

## Decisions

- Page texts come from the 2024 regulation (ROF), the 2025 minimal programme and the 2022 magazine; the source is named on the page.
- The Belcanto rules give the entry deadline as 1 August 2026, and once as 1 August 2025. The site uses 2026 and names the other date.
- The manager is Florian-Dan Georgescu in the 2025 and 2026 documents, „Florin Georgescu” in the 2022 magazine.
- Accounts ending in „XXXX” are complete: Trezorerie accounts are written so, and they pass the mod 97 check.
- The deputy director and the heads of service come from the 2026 declarations of interests: only name and position are used.

## For the next site

- Declarations of interests state the position of each signatory: a source for names missing from the management page.
- Photos can hide inside a magazine PDF. `pdfimages -j` gave single photos, some stored upside down (`magick -flip`), and whole pages at 300 dpi from which larger crops can be cut.
- Procurement notices name dates, places and artists of events that have no page of their own.
- A letterhead inside a form PDF can hold a larger logo than the website.
- After deleting CSS rules with a pattern, count the braces: a leftover `@media {` hid the rest of the styles on phones only.
