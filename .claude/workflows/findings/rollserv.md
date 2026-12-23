# rollserv

Source: https://www.rollserv.ro/. Romanian only. Structure borrowed from imaxim (plain pages and one CSS file).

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
| Magazin piese: Contul meu | Not needed here: no accounts |
| Jurnal service | `/jurnal` |
| Contact | `/contact` |
| Programare (button) | `/contact#programare`, also for "Oferta reparație" |
| Footer: Facebook | Footer and `/contact` |

## Questions for the firm

- Can you send the logo as a file, and photographs?
- Area, hours and prices of the towing service?
- ITP tariffs, and do the opening hours also apply to the ITP station?
- Number and date of the authorisations in force?
- Until what time are you open on Thursday?
- Stock, prices and delivery terms for parts?
- Which works does the firm do on tachographs?

## Choices

- Each weekday has its own row, with a request to phone first.
- The pages say "județul Buzău", because the address is in Gura Câlnăului.
- The parts list is shown with its date, September 2015, and without prices.
- The hydrographics text stays in the journal entry of June 2016, with its date.
- Authorisations are shown with a request for the ones in force.
- "camioane și semiremorci" is a line of its own in the list of works.
- Colours: blue and orange. The dashed road line under the name is the motif, and it returns as the road under the vehicles.
- autorolla.ro and Facebook are linked but were not opened by our tools: check both by hand.

## For the next site

- Drawing vehicles at one scale, on one line, explains "what we inspect" without photos. With `flex: 1 0 auto` and a border under each item, the line stays unbroken when the row wraps.
- For a share image made from a page in a browser script, wait for React to load before you replace the page's content; otherwise it puts its own content back.
