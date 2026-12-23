# baumont

Redesign prototype for Baumont (Baumont Kft. / S.C. Baumont SRL), building contractor, Odorheiu Secuiesc. Source: http://www.baumont.ro/ (Hungarian first, Romanian second; read on 23 December 2026).

## Original menu and where each item went

The original menu has four items and no groups, so it stays flat, in the same order and with the same labels. The footer repeats it, as on the original.

| Hungarian | Romanian | Here |
| --- | --- | --- |
| Rólunk (also the front page) | Despre noi | `/rolunk`, `/ro/despre-noi`; the front page `/`, `/ro` sums up all four pages |
| Szolgáltatásaink | Servicii | `/szolgaltatasaink`, `/ro/servicii` |
| Referenciák, with one page for each of six works | Referințe | `/referenciak`, `/ro/referinte`: one section with all photos for each work |
| Kapcsolat (address, phone, map, message form) | Contact | `/kapcsolat`, `/ro/contact`; the form is linked, not copied |

## Open placeholders

- Opening hours, tax and trade register numbers.
- Year, client and description of each reference work; what was built at Galambfalva / Porumbeni (the source gives only the place).

## Notes

- The two language versions differ slightly. Funeral chapels stand only in the Hungarian list, finishing works only in the Romanian one. Both are shown in both languages.
- "Külső munkálatok" / "Construcții exterioare" is one of the three main activities, but has no list of its own on the services page. Its items (earthworks, green areas, roads and bridges) come from the list of work phases on the about page.
- Place names follow each language's own page: Fenyéd is Brădești, Ivó is Izvoare, Keresztúr is Cristuru Secuiesc. The two language versions list the works in different orders; here one order is used for both, and Galambfalva, which has no description, is not first.
- The two photos of the water network carry a camera date from 2014. It is not used as the year of the work, which stays a placeholder.
- The map link is a search for the address, and is labelled so.
- Eight photos have resized copies here; five are linked. Alt texts describe only what is visible.
- The logo is redrawn as SVG. Its lettering is the free typeface Play, which is also used for the headings. The first photo is cut to the outline of the house in the logo.
- Code started from the `stoneharghita` branch (one root layout per language), with Hungarian at the root address.
