# confilerproduct: CON FILER PRODUCT SRL, limestone filler

Source: https://confilerproduct.ro/ (read 23 December 2026). Language: Romanian only. No terms page.

## Original menu and where each item went

The original has no groups, so the menu is flat. The bar has five items; a side list on every page adds two more.

| Original | Here |
| --- | --- |
| principal | `/` |
| Despre noi (side list) | `/despre-noi` |
| produse | `/produse` |
| echipamente | `/echipamente` |
| Proces Tehnologic (side list) | `/proces-tehnologic` |
| Fonduri Europene | `/fonduri-europene` |
| contact | `/contact` |
| Descărcare documente (on Despre noi) | `/produse#documente`, linked to the original files |

The contact form is replaced by phone and e-mail links.

## Questions for the company

- Can the company send its current certificate and data sheet? The page names the ICECON CERT certificate of 2012 with its validity, 3 May 2015.
- Capacity: 14 t/h and at most 200 t in 24 hours are shown under their own names. Has the capacity changed after the EU project?
- Are the hours (Monday to Friday, 08:00 to 16:00) still right, and do they apply to loading at Căteasca?
- Has the EU project (end date 27 August 2026) been completed? The page gives the dates only.
- The project notice on `/fonduri-europene` is the official text word for word, in the same order and under the same titles, with diacritics added. Do not shorten it.

## Open placeholders

Data sheet and current certificate, particle size of the micronised filler, minimum quantity, delivery area (`/produse`); street and access road of the plant, loading hours (`/contact`). Prices are not published.

## Choices

- Diacritics were added to the texts. "Căteasca" is spelled as in the certificate.
- "CaCO₃ > 95%" describes the limestone that goes in, so the pages give it for the stone, not for the filler.
- The pages ask visitors to confirm quantities by phone. Question: from which year are the production figures?
- The test report may be copied only in full with the laboratory's consent, so it is linked and its values are not shown.
- Left out: the activity code, the number of employees the ISO statement about the machines and the planned HACCP programme, the sentence about cements with limestone filler, and three photos (a quarry blast and two wheel loaders). Question: were they taken at the plant?
- The three logos of the EU project were cropped from the picture on the original project page.

## For the next site

- The published photos are at most 495 px wide, so the first screen is a drawing: `public/piatra-pulbere.svg`, Voronoi cells that shrink from left to right (scipy: seeds with density 1/size², three rounds of Lloyd relaxation, cells scaled down to leave a joint). A second file with other proportions serves phones.
- `Picture.tsx` never shows a photo wider than 1.15 times its published size.
- Overpass sits high on its line. Buttons need about 0.2rem more padding above than below.
- `mfe.gov.ro` refuses automated requests; the link is the one the company publishes and was not opened.
