# sharkssecurity

Source: https://www.sharkssecurity.ro/ (Romanian only), read on 23 December 2026.
`robots.txt` allows every page. No terms page; the footer has a plain copyright line from 2013.
The dated pages are from 2013, so visitors are asked to phone first.

## Original menu and where each item went

The original is a flat list. "Produse și servicii" leads to 16 categories, which are a dropdown here.

| Original | Here |
| --- | --- |
| Home, with "Cămin" and "Afacere" | `/`; the two pages are `/pentru-camin` and `/pentru-afacere`, also in the dropdown |
| Despre Sharks Security (Cine suntem, Misiune, Viziune, Valori, Diplome și atestări) | `/despre`, same sections |
| Produse și servicii, 16 categories | `/servicii` and one page each under `/servicii/`; the dropdown sorts them into four groups |
| Control acces hotelier, online and offline subpages | one page, compared in a table |
| Portofoliu, 7 pages | `/portofoliu`, all 65 clients in the original order, with a filter |
| Promoții | left out: no current promotion |
| Support tehnic și articole | `/articole`: three articles in short, all five linked |
| Contact | `/contact`; the offer form is linked, not copied |

## Open placeholders

- Opening hours (`/contact`).
- Current licence and quality certificate (`/despre`). The published licence runs to 13 April 2015, the ISO 9001:2008
  certificates to 29 November 2014. They are shown with these dates. The two fire authorisations of 29 August 2012 have no end date.

## Choices to confirm with the company

- "De peste 8 ani" is undated and left out. "Înregistrată în 2005" comes from the trade register number on the licence.
- Address: the contact page gives Intrarea Aniversării nr. 39A. The 2011 certificates also name a work unit at nr. 41; not shown.
- What is offered (design, sale, installation, service, maintenance) differs between categories and is copied for each one.
  Emergency lighting and structured networks state none, so none is listed there.
- Left out as dated: video resolutions and compression, the smoke vent percentages, energy claims about LED. Figures from the 2013 press article are not repeated.
- Portfolio names are kept as published, with diacritics added; some companies have since changed their name. The works have no dates.
- No prices, guarantees, response times or area served are published.

## Pictures

- Linked from the company's site, always at the www address. They are small (250 to 1000 px), so no picture is shown larger than its own size.
- The five documents are over 600 kB each, so resized copies are in `public/images/`; each links to the original scan.
- The two banners with people have text in the picture and are not used. The phone picture shows another company's app and is not used.
- The sketch on `/contact` uses OpenStreetMap street positions, so its caption carries the credit.
- The mark is redrawn by hand from the banner (`src/components/Logo.tsx`): one half, then the same half turned by 180 degrees.

## For the next site

- First screen: a floor plan with numbered devices (`src/components/Plan.tsx`), the numbers repeated in an HTML list of links, so the drawing has no small text on phones.
  Pointing at a name fades the other devices (`:has()`, no script).
- A dropdown with 19 links: three columns with `grid-area` for each group (`globals.css`, `.sm-panel[data-long]`).
- `PortfolioList.tsx`: filter buttons with counts, and `?sistem=` in the address so service pages can link to their own clients.
- The code comes from `scorpionsecurity`; hero, blocks, colours, font and order are new. No text or picture was taken over.
