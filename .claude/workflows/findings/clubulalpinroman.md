# clubulalpinroman

Clubul Alpin Român, București. Romanian only. Official site: https://clubulalpinroman.ro/
Read on 22 December 2026. `/robots.txt` closes only `/wp-admin/`, with no crawl delay; requests were kept over a second apart. No terms page or copyright notice on the national site. The terms of carcluj.ro (Filiala Cluj) reserve its texts and pictures, so only plain facts and links come from there.

## Menu

New menu: Proiecte, Despre noi, Organizare, Cămin și refugiu, Asigurare, Buletin nivologic, Contact, and the button "Cum devin membru?".

| Original | New place |
| --- | --- |
| Home | the logo |
| Proiecte: two Dry tooling entries | `/dry-tooling`, one `#section` each |
| Alpinism: Abilități de vară | `/carti` |
| Formular incidente și accidente | `/accidente-montane` |
| Reabilitarea Refugiului Coștila | `/refugiul-costila#reabilitare` |
| Faleză Pietrele lui Solomon | `/faleza-junilor` |
| Mentorat Next Summit, ediția 1 and 2 | `/next-summit`; the editions are links to the official pages |
| Cursuri | `/cursuri` |
| Despre noi: Istoric; Statut; Beneficii; Plata cotizației | `/istoric`; `/despre-noi` with the PDF; `/beneficii`; `/cum-devin-membru#cotizatie` |
| Organizare: Conturi; Consiliul director; Cenzori; Instructori; Filiale; GDPR | `/conturi`; `/conducere`; `/conducere#cenzori`; `/instructori`; `/filiale`; `/documente#gdpr` |
| Documente, with the UIAA policy | `/documente` (under Organizare); `/articole/politica-uiaa-zone-de-aventura` |
| Contact; Link-uri utile | `/contact`; `/linkuri-utile` (under Contact) |
| Cum devin membru? | the button, `/cum-devin-membru` |
| ASIGURARE | `/asigurare` |
| Caminul Alpin | `/caminul-alpin`, a page of our own; the original item points to caminulalpin.ro, which did not open on 22 December 2026 |
| Buletin Nivologic 2024-2025 | `/buletin-nivologic` |
| Home page: news and categories | `/noutati`, `/ghiduri`, and `/arhiva` with all 302 articles linked by year |

Expedition grants were outside the menu: `/burse-expeditii`, linked from `/proiecte`.

## Choices between official sources

- E-mail: contact@clubulalpinroman.ro, from the 2026 notices. Older pages use another domain.
- Dues: national page of April 2024 (150, 135, 75 and 50 lei), the same as Filiala București.
- Căminul Alpin: 50 and 70 lei from the page of Filiala București; the national page of 2021 has 30 and 40. Both are named on the page.
- Insurance: 2026–2027 page of Filiala Cluj, instead of the national article of 2020.
- Refuge altitude: 1,680 m in the statute, 1,690 m in the project article. Both are given.
- Founding: 18 March 1934 (history); court registration 10 September 1936 (statute).
- UIAA manual: a 2022 national notice says it is sold out; Filiala București sells it for 80 lei.
- Avalanche bulletin: the button opens the address where ANM keeps its latest bulletin. The club's own list ends on 30 April 2025; those of 29 January and 24 February 2025 are not linked.

## Open placeholders

- Cămin: capacity, booking contact, house rules.
- Refuge: who looks after it now, restrictions.
- Accounts: Filiala Cluj (and its dues), Bacău, foreign currency.
- Opening hours of the București premises; president and contact for Bacău.
- Current list of instructors; next avalanche course; whether Next Summit and the national grants continue.
- Whether the accident insurance of 2020 is still offered.
- Whether the two recommendations on the application form are required.
- Results of the April 2026 general assembly and of the June 2023 meeting on route ethics.

## Goes stale

- General assembly of 23 January 2027: the home notice changes by itself the day after; then update `/conducere`, `/filiale` and the news.
- `/cursuri`: activities disappear by themselves after their last day. They were read on 22 December 2026.

## For the next site

- WordPress publishes smaller copies of each upload (`-768x576`, `-1024x768`): linked together in `srcset` they avoid copies in git. `/wp-json/wp/v2/media` lists the sizes. Ghost has `/content/images/size/w1000/`.
- Look at every linked photo before writing its alt text; captions in articles do not say what each picture shows.
- Seven labels and a button need about 1360 px in one row; the menu breakpoint was raised to that.
- On a photo with a light foreground, dark text at the foot needs no dark overlay. On phones the title goes under the photo.
- climbromania.ro, thecrag.com and vdiffclimbing.com refuse automated requests, so their links, taken from the club's own page, were not checked.

## Style

Navy `#37336e` from the official site's bar, charcoal and the edelweiss from the badge. Montserrat for headings, Source Sans 3 for text. Changed copies in `public/`: badge, edelweiss, favicon, share image, manual cover.
Blocks are in `src/car/blocks.tsx`. News and guides: `content/articles/*.json`.
