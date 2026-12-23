# sharkssecurity

Source: https://www.sharkssecurity.ro/. Romanian only.

## Original menu and where each item went

The original is a flat list. "Produse și servicii" leads to 16 categories, which are a dropdown here.

| Original | Here |
| --- | --- |
| Home, with "Cămin" and "Afacere" | `/`; the two pages are `/pentru-camin` and `/pentru-afacere`, also in the dropdown |
| Despre Sharks Security (Cine suntem, Misiune, Viziune, Valori, Diplome și atestări) | `/despre`, same sections |
| Produse și servicii, 16 categories | `/servicii` and one page each under `/servicii/`; the dropdown sorts them into four groups |
| Control acces hotelier, online and offline subpages | one page, compared in a table |
| Portofoliu, 7 pages | `/portofoliu`, all 65 clients in the original order, with a filter |
| Promoții | not rebuilt |
| Support tehnic și articole | `/articole`: three articles in short, all five linked |
| Contact | `/contact`; the offer form is linked, not copied |

## Questions for the company

- Opening hours (`/contact`)?
- Current licence and certificates, with number and validity (`/despre`)?
- Current promotions, guarantees, response times, area served?
- Years of the reference works, current names of the clients?

## Choices

- Licence and certificates: "Cereți licența și certificatele în vigoare". The two fire authorisations have no end date and are shown.
- Address: Intrarea Aniversării nr. 39A.
- What is offered (design, sale, installation, service, maintenance) is listed for each category.
- Portfolio names are kept as published, with diacritics added.

## Pictures

- Linked from the company's site, always at the www address. No picture is shown larger than its own size (250 to 1000 px).
- The two authorisations have resized copies in `public/images/`; each links to the original scan.
- The sketch on `/contact` uses OpenStreetMap street positions, so its caption carries the credit.
- The mark is redrawn by hand from the banner (`src/components/Logo.tsx`): one half, then the same half turned by 180 degrees.

## For the next site

- First screen: a floor plan with numbered devices (`src/components/Plan.tsx`), the numbers repeated in an HTML list of links, so the drawing has no small text on phones.
  Pointing at a name fades the other devices (`:has()`, no script).
- A dropdown with 19 links: three columns with `grid-area` for each group (`globals.css`, `.sm-panel[data-long]`).
- `PortfolioList.tsx`: filter buttons with counts, and `?sistem=` in the address so service pages can link to their own clients.
- The code comes from `scorpionsecurity`; hero, blocks, colours, font and order are new. No text or picture was taken over.
