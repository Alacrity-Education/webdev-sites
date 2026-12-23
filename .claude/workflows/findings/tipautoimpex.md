# tipautoimpex (Tip-Autoimpex S.R.L., Târnovița, Harghita)

Source: https://tipautoimpex.ro/, read on 22 December 2026. `robots.txt` allows pages and `/media/`, but not `/themes`:
nothing under `/themes` is fetched or linked. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` ("Acasă") |
| Servicii > Servicii de transport | `/servicii#transport` |
| Servicii > Lucrări cu utilaje | `/servicii#lucrari-cu-utilaje` |
| Produse > Beton și produse din beton > Produse prefabricate din beton | `/produse#prefabricate` |
| Produse > Beton și produse din beton > Beton | `/produse#beton` |
| Produse > Produse de balastieră | `/produse#balastiera` |
| Utilaje noi > Takeuchi | `/utilaje-noi` |
| Utilaje second hand > Mercedes | `/utilaje-second-hand` |
| Contact | `/contact` |
| Home page, side column: Parteneri | text and link in `/utilaje-noi` |
| Home page, side column: Proiect finanțat de UE | `/proiect-finantat-de-ue`, linked from the home page and the footer |

The original top menu is flat; its side lists on the section pages became the dropdowns. "Utilaje noi" and
"Utilaje second hand" have one entry each, so they are plain links.

## Choices

- Used Mercedes-Benz Atego: the page asks visitors to phone for price and availability.
- Concrete table: "CIFA" and "POMPA" are read as the way of delivery; class C6/7,5 is marked "întrebați".
- EU project: planned for 19.12.2024 – 19.12.2026, from the launch communiqué.

## Open placeholders

Opening hours; fiscal code and trade register number; loading place, if different from the address; prices, minimum
quantity, delivery area and cost; certificates and declarations of performance; Takeuchi models, data, warranty and
service; used excavators in stock; rates for transport and rental.

## Pictures

- Linked from `/media/`, except two changed copies: the Takeuchi excavator (resized) and the vehicle yard (cropped).
- The logo is traced from the picture in the launch communiqué (`pdfimages`, picture 10). Black is its only colour; the
  ochre accent comes from the quarry photo.

## For the next site

- `src/blocks/Grains.tsx` draws the largest grain of each aggregate size to one scale: useful for quarries.
- `src/blocks/Table.tsx` accepts groups without a title.
- Logos inside a communiqué or a brochure can be much larger than the ones on the pages. Look at every extracted picture:
  a PDF of a funded project also carries the logos of the agencies.

## Questions for the company

- Is the new concrete unit finished?
- C6/7,5: which consistency, and is it delivered by mixer or by pump?
- Are the product lists, the transport services and the Takeuchi offer up to date?
- Is the used Mercedes-Benz Atego still for sale?
