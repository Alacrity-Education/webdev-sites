# rollserv

Source: https://www.rollserv.ro/, read on 23 December 2026. Romanian only. Structure borrowed from imaxim (plain pages and one CSS file).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Servicii | Servicii > Toate serviciile, `/servicii` |
| Servicii: Reparații și întreținere, Tinichigerie, Vopsitorie, Tractări auto | `/servicii#reparatii`, `#tinichigerie`, `#vopsitorie`, `#tractari` |
| Servicii: ITP | `/itp` |
| Magazin piese: Piese noi | `/piese`, with a link to the firm's shop |
| Magazin piese: Piese dezmembrări (autorolla.ro) | `/piese#dezmembrari`, with the external link |
| Magazin piese: Plasează comanda, Coș | `/piese#comanda` ("Cum comandați": phone or e-mail) |
| Magazin piese: Contul meu | Left out: there are no accounts here |
| Jurnal service | `/jurnal`; the post "Vopsitorie profesionistă" has only a title and is left out |
| Contact | `/contact` |
| Programare (button) | `/contact#programare`, also for "Oferta reparație" |
| Footer: Facebook | Footer and `/contact` |

## Open placeholders

- The logo and photos. The name is set as text, and the drawings are ours.
- Area, hours and prices of the towing service.
- ITP tariffs, and whether the opening hours also apply to the ITP station.
- Current stock, prices and delivery terms for parts.

## Choices

- Thursday: the contact page closes at 16:00, the home page at 16:30. The earlier time is shown, with a request to phone first.
- The address is in Gura Câlnăului, so the pages say "județul Buzău", not "Buzău".
- The parts list is from September 2015. It is shown with that date and without prices.
- The hydrographics text and its phone number are from June 2016 and appear only in the dated journal entry; the services page links to it with its date, and the home page does not mention it.
- Names of employees and the partner network in the header are not shown: their date is unknown.
- "camioane și semiremorci" is a separate line in the list of works, so it is not tied to repairs or bodywork.
- Colours: the blue and orange of the firm's website. The dashed road line under the name is the motif, and it returns as the road under the vehicles.

## Links not opened

- autorolla.ro (its robots.txt refuses us) and Facebook. Check both by hand.

## For the next site

- Drawing vehicles at one scale, on one line, explains "what we inspect" without photos. With `flex: 1 0 auto` and a border under each item, the line stays unbroken when the row wraps.
- For a share image made from a page in a browser script, wait for React to load before you replace the page's content; otherwise it puts its own content back.
