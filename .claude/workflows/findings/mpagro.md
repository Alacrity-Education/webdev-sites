# mpagro (M&P AGRO SRL, Cernat, Covasna)

Source: https://www.mpagro.ro/, read on 23 December 2026. `robots.txt` allows the pages used. Romanian only.

## Original menu and where each item went

One side panel with two groups. Both are kept, with their order and labels.

| Original | Here |
| --- | --- |
| Produse agricole: Cartofi, Morcovi, Ceapă, Cereale, Sfeclă de zahăr, Soia, Rapiță | dropdown "Produse agricole", same addresses (`/cartofi` ...) |
| Bar with the seven crops on each crop page | `CropTabs`, read from the menu |
| Prima pagină | `/` |
| Despre noi | `/despre-noi` |
| Vânzări | `/vanzari` |
| Galerie foto | `/galerie-foto` |
| Noutăți (one article) | `/noutati` |
| Contact | `/contact`; the form is replaced by phone and e-mail |

## Decisions

- Dates: the CMS dates "Despre noi" 20 July 2016 and "Vânzări" 15 August 2016, so their figures carry 2016. Variety photos were added in January and August 2017, so the variety lists carry 2017.
- Potato varieties live once, in `content/globals/cartofi.json`, with the uses of each. The home page lists and the filter on `/cartofi` read the same file; `/cartofi#samanta-a` opens a filter.
- The sales table lives once, in `content/globals/vanzari.json`. The strip of months starts in July, so no season is cut in two.
- First screen: the potato field, with the title in the sky and the buttons on the plants. The `object-position` keeps the horizon under the title at every width.
- Logo redrawn as SVG from the published picture: letters and leaf with `potrace`, circle and furrows drawn by hand. The furrows are the only motif, above the footer.
- Three frames of the farm's film are copies in `public/images/`, in two sizes, and so is the share image. All other photos are linked.
- Grammar of the trait values made uniform (feminine for "coajă", masculine for "miez").
- The unit of the dry matter figures (VR808, Arsenal, Hermes) is not added.

## Open placeholders

- Opening and loading hours (`/contact`).
- Text about the 2015 potato convention (`/noutati`).

## Questions for the farm

- Which potato, vegetable and wheat varieties are for sale this season, and in which seed classes?
- What are the current area, number of employees, storage capacity and quantity of imported seed?
- Do the availability months and packaging still apply? What applies to sugar beet and maize?
- Which maize hybrids are grown?
- What does the value 30–33% for MV Kepe measure, and is it a hard wheat?
- Is the dry matter of VR808, Arsenal and Hermes in percent?
- Which GLOBALG.A.P. certificate is in force, and until when?
- Which clients and partners should be shown today?
- Who answers at each of the four phone numbers?
- Which social media pages belong to the farm? What are its CUI and trade register number?

## For the next site

- A percentage `flex-basis` needs a real `height` on the parent; with `min-height` alone it collapses.
- A short film on the farm's own site is a good source of wide photos: `ffmpeg -ss 14.5 -i film.mp4 -frames:v 1 cadru.png`.
