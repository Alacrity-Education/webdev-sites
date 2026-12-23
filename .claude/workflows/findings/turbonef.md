# turbonef

Source: https://turbonef.ro/ (Romanian only): home, "Despre noi", "Servicii", "Portofoliu" with its six galleries,
"Contact", "Cere oferta".

## Original menu and where each item went

The original menu is flat. The six galleries behind "Portofoliu" are its dropdown here.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii` |
| Portofoliu | "Portofoliu" (dropdown), "Tot portofoliul" `/portofoliu` |
| Portofoliu: Clopote de biserica | `/clopote` |
| Portofoliu: Cruci de turla | `/cruci-de-turla` |
| Portofoliu: Obiecte bisericesti | `/obiecte-bisericesti` |
| Portofoliu: Obiecte de arta | `/obiecte-de-arta` |
| Portofoliu: Obiecte amenajari | `/obiecte-amenajari-si-exterior` |
| Portofoliu: Statui | `/statui` |
| Blog | `/blog`, the six dated works from the home page |
| Contact | `/contact` |
| Cere oferta | `/cere-oferta`, the red button: phone and e-mails with the subject and the questions filled in |

The privacy policy is about the company's own forms. This site has none, so it has no such page.

## Choices to confirm with the company

- Bells are given from 10 kg to 12 tonnes, crosses from 0.75 m to 4 m, as on the services page.
- ISO 9001:2015, certificate 33/6/9/1, with a request to ask for the current one.
- Works on `/blog` carry the dates of the articles.
- Photos are linked. Bells with the names of donors and busts of present-day people are left out.
- The logo is redrawn as SVG from the published one.
- The drawing on `/cruci-de-turla` shows heights to scale, not a model.

## Questions for the company

- Prices, lead times, transport and guarantee (`/cere-oferta`)?
- Which hours apply to visits to the showroom?
- Is 0740 217 299 the right WhatsApp number (`/contact`, `/cere-oferta`)?
- In which years did you take part in the trade fairs?
- Which alloy are the statues cast in?

## For the next site

- WordPress themes list only their own square crops, but the standard uncropped `-768x<height>` copies are there too.
- A dark photo can end in the section's own colour: `mask-image: linear-gradient(...)` over the same dark background.
- Commissioner has a `FLAR` axis: `font-variation-settings: 'FLAR' 100` gives headings a cut like cast letters.
- To start a text at the page's edge while a photo runs to the edge of the screen, use grid columns
  `minmax(gutter, 1fr) text photo minmax(gutter, 1fr)`. `100vw` counts the scrollbar and shifts the text.
