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

## Dates of the published facts

- Product lists: 5 February 2015. Transport: 24 August 2015. Works: 4 November 2015. Takeuchi: 31 January 2017.
- Used Mercedes-Benz Atego: 2 February 2017. Its price stands only on its own page, with that date.
- Block type A: the list says 160x80x40, the drawing shows a height of 800 mm. The page shows both.
- Concrete table: the rows "CIFA" and "POMPA" have no column title in the list; here they are read as the way of delivery.
  Class C6/7,5 has no such rows, so its delivery is marked "neprecizat".
- EU project: planned for 19.12.2024 – 19.12.2026, from the launch communiqué. No page says the new unit is finished.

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

## Source notes taken off the pages

The pages now speak only to visitors. The earlier wording, with the source and date of each fact:

- * Pentru C6/7,5 lista dă numai Dmax 31,5 mm. Nu spune consistența și nici dacă betonul se livrează cu cifa sau cu pompa: întrebați la telefon.
- Comunicatul anunță începerea proiectului. Un comunicat despre finalizare nu era publicat pe site-ul oficial la 22 decembrie 2026.
- Din comunicatul de lansare publicat de firmă.
- Preț publicat la 2 februarie 2017: **13.500 €, fără TVA**. Întrebați la telefon dacă vehiculul mai este de vânzare și la ce preț.
- Un singur anunț este publicat, din 2 februarie 2017. Sunați pentru disponibilitate înainte de a veni.
- Vindem și excavatoare compacte și miniexcavatoare Takeuchi second hand. Pe site-ul oficial nu este publicat acum niciun astfel de utilaj (verificat la 22 decembrie 2026), așa că întrebați la telefon ce este disponibil.
- [Formularul de pe site-ul oficial](https://tipautoimpex.ro/contact/)
- În desen: 1600 × 800 × 800 mm, cu partea de sus în două ape. Denumirea din listă spune 40 la înălțime: confirmați la telefon.
