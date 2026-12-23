# clubulalpinroman

Clubul Alpin Român, București. Romanian only. Official site: https://clubulalpinroman.ro/
Read on 22 December 2026. `/robots.txt` allows the pages used; requests were kept over a second apart. The terms of carcluj.ro (Filiala Cluj) reserve its texts and pictures, so only plain facts and links come from there.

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
| Caminul Alpin | `/caminul-alpin`, a page of our own |
| Buletin Nivologic 2024-2025 | `/buletin-nivologic` |
| Home page: news and categories | `/noutati`, `/ghiduri`, and `/arhiva` with all 302 articles linked by year |

Expedition grants were outside the menu: `/burse-expeditii`, linked from `/proiecte`.

## Questions for the club

- E-mail: contact@clubulalpinroman.ro is used, from the 2026 notices. Is that right?
- Are the dues 150, 135, 75 and 50 lei? The national page of April 2024 is used.
- Căminul Alpin: 50 and 70 lei, or 30 and 40? Both are named on the page.
- Is the insurance of the 2026–2027 page of Filiala Cluj the one offered? It is used.
- Is the refuge at 1,680 m or 1,690 m? Both are given.
- Founding: 18 March 1934; court registration 10 September 1936. Both right?
- Can the UIAA manual still be bought? Filiala București sells it for 80 lei.
- Cămin: capacity, booking contact, house rules?
- Refuge: who looks after it now, restrictions?
- Accounts: Filiala Cluj (and its dues), Bacău, foreign currency?
- Opening hours of the București premises; president and contact for Bacău?
- Current list of instructors; next avalanche course; do Next Summit and the national grants continue?
- Is the accident insurance still offered?
- Are the two recommendations on the application form required?
- Results of the April 2026 general assembly and of the June 2023 meeting on route ethics?

The avalanche bulletin button opens the address where ANM keeps its latest bulletin.

## Dated content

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
