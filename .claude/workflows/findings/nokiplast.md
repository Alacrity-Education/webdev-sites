# nokiplast

Redesign proposal for NOKIPLAST SRL, Salonta: PVC windows and doors from GEALAN profiles.
Source: https://nokiplast.ro/, read on 22 December 2026. Romanian and Hungarian here; the original also has English, Dutch and Italian, linked in the footer.

## Original menu and where each item went

| Original | Here (Hungarian under `/hu`) |
| --- | --- |
| Home | `/` |
| Produse, with a side list: Linear, S9000, Roto NX, Sticlă | `/produse` and a page each. The menu group also has the two pages linked only from pictures: S 8000 IQ and Winkhaus |
| Noutăți, with a side list: IKD, STV, acrylcolor, KUBUS, SMOOVIO | `/noutati` with a section each; `/noutati/acrylcolor` also holds the colour chart |
| Cere Ofertă | `/cere-oferta`; the form is linked, not copied. The e-mail link opens with the requested points already written |
| Referințe | `/referinte`, sorted by kind of building; the Romanian and Hungarian galleries differ and are shown together |
| Contact | `/contact` |
| Protecția datelor cu caracter personal | footer link to the official page |
| Certificaat (Dutch only) | not copied: certificates of the profile maker, with validity dates from 2020 to 2022 |

## To be supplied by the firm

- opening hours of the workplace
- whether it measures, fits and delivers, where, how fast, and its own guarantee
- valid certificates of the products
- whether S 8000 IQ is still made (the product page now presents GEALAN-LINEAR in its place)
- which hardware is standard: Winkhaus Active Pilot or Roto NX. Both are published; the pages tell visitors to ask
- place and year of the reference works

## Choices

- Only published facts: fitting is not mentioned on the official pages, so it is not claimed here.
- The registered seat (Piața Democrației nr. 6) comes from the data protection page; visitors are sent to the workplace (str. Iosif Vulcan 20A).
- The home page text mentions an ISO 9001 standard; it is left out until the firm supplies the certificate and its date.
- Uf 0.92 of S 9000 is a development target of the profile maker, and is written so. The Uf 0.88 of KUBUS stands only on the Hungarian page, so it is only on ours.
- Two gallery photos with vehicles in the foreground are left out. Pictures with children are not used.
- All photos are linked. The logo is traced in two colourings: that of the sign on the building, and white for the footer.
- Window drawings are our own (`src/components/Drawing.tsx`): sash lines meet at the handle, a triangle tilts, an arrow slides.
- No link to two suppliers' websites, because their `robots.txt` limits automated checks: the glass maker and Winkhaus.

## For the next site

- A colour chart published as one picture can become real swatches: use the picture as a CSS background and shift it by the row height (65 px here), over a colour measured from it for when it does not load (`src/blocks/Colours.tsx`).
- An evening photo with a plain sky can carry the title: measure the sky, use it as the flat colour above, and fade the top of the photo into it with `mask-image`.
- Language versions of one site can hold different photos and figures. Read all of them that you publish.
- Two languages: one root layout each plus `global-not-found.tsx`; every page file names its counterpart in `alternate`, which feeds the switch and `hreflang`.
- React keys end up in the page's data: use the index and not the text, or Markdown shows up in a search for `](`.
