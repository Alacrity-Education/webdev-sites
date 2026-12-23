# tehnomiva

Prototype for S.C. TEHNOMIVA SERV S.R.L., Tîrgu Neamț. Source: https://tehnomiva.ro/ (read 23 December 2026).
Its `robots.txt` closes only `/cgi-bin/` and `/tmp/`. No terms page and no copyright notice.

## Original menu and where it went

Flat, four items, kept in the same order with the same labels.

| Original | Here |
| --- | --- |
| Pagina principală | `/` |
| Despre noi | `/despre-noi`: activities, works, area |
| Galerie | `/galerie` |
| Contact | `/contact` |

## Sources and decisions

- Activities, works, founding year: "Despre noi". All 16 works are listed, sorted into four groups made for this site.
- Area served: the description of the home page.
- Period of the ApaServ agreement (13.06.2012 – 13.06.2014), tax number and trade register number: the document in the gallery, dated June 2012. They are shown with that date and a request to phone.
- Ten of the eleven gallery pictures are linked. The document is given as text only.
- Captions describe what is visible, because the source names no place.
- The company writes "Tîrgu Neamț"; the spelling is kept.
- There is no drawn logo. The name is set in Raleway and the text in Merriweather Sans, the two families the company uses.
- Colours come from the company's photographs: pipe orange and the green of the woods.

## Placeholder

- Opening hours, on `/contact`.

## Questions for the firm

- Which authorisations and agreements are in force, with number and date?
- What are the working hours?
- Which photograph belongs to which work, and from which year?
- Which works are the most recent?
- Which counties are served today?
- Which company details (tax number, register number, address) should be shown?
- Is the fax still in use?

## Notes for the next site

- The code started from the `sistemgas` branch: page reader, menu, footer, `facts` and `placeholder` blocks.
- `Photos` block: each photo gets a width in proportion to its shape (`flex: ratio 1 0`), so portrait and landscape photos share one height without cropping.
- Photographs of 450 × 600 make a sharp first screen when they stand beside the text at their own size.
- `public/og.jpg` is a capture of the first screen.
