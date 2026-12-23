# paultrans

Paul Trans SRL, Timișoara: road freight, forwarding, distribution, warehousing, truck service.
Source: https://www.paul-trans.ro/, read on 23 December 2026. Romanian only.

## Original menu and where each item went

The menu is flat: seven items. Labels and order are kept; the groups come from the pages behind them.

| Original | Here |
| --- | --- |
| Home | `/` (the logo; "Acasă" in the footer) |
| Casa de expeditii | `/casa-de-expeditii`, in a group with `/despre-noi` (home teaser "Bine ati venit") and `/despre-noi#galerie` (home "Galerie foto") |
| Servicii transport | `/servicii-transport`, with one page for each service |
| Distributie marfa | `/distributie-marfa` |
| Depozitare logistica | `/depozitare-logistica`, with `#transbordare` from the 2017 and 2018 articles |
| Service auto (home teaser) | `/service-auto`, with `#itp` and `#parcare`, as an item of its own because truck drivers look for it |
| Noutati | `/noutati`: 33 dated articles that link to the official text, and a link to the full archive, which also holds the greetings, the call for subcontractors and three general articles |
| Contact | `/contact` |
| "Solicita oferta transport" button | `/cerere-oferta`, the highlighted button: official form, e-mail with the same fields, phone |
| GDPR | link in the footer and on `/contact` |

The 13 services became 12: "Transport frigorific" and "Marfuri perisabile" describe one service.
They are listed in two groups: how the goods travel, and what they are.

## Dates and choices

- Terms and figures that come from dated articles carry the date: 3–7 days for part loads (February 2016), 24–48 hours for express (August 2017),
  global insurance (January 2018), forklift and crane (2018), hours of the ITP station (November 2018).
- Only the contacts of the Contact page are used.
- The e-mail button opens a message that lists the fields of the official form. There is no form on this site.
- The loading plans (`src/components/LoadPlan.tsx`) are drawings: green pallets are the customer's.

## Questions for the company

- Opening hours of the office, the warehouse, the truck service and the ITP station? A direct phone for the service?
- Which certificates and authorisations are valid now (ISO, GMP+, AEO, sanitary-veterinary)?
- Which vehicle brands does the company represent today?
- How many trucks does the company own, and how large is the warehouse?
- What are the present insurance limit and insurer?
- Liquids: which road tankers and which rail tank wagons are available?
- For which countries are part loads possible now?
- Postcode, and spelling of the industrial park (Monlandys)?
- Is there a funded project whose notice should be shown?
- Is there a vector file of the logo? It was redrawn from the published one.

## Photos and look

- Photos are linked from the company's website. Only the first picture is a changed copy (three widths, WebP), because the original is 1.8 MB.
- Colours come from the logo: lime for flat areas, a dark shade of it for text, charcoal.

## For the next site

- A globe with meridians is quicker to compute than to trace: project the sphere with a tilted axis and read the tilt from three points of the logo.
- A wide photo with an empty upper third can carry the title on a wide screen. Below the menu breakpoint, put the title above the photo instead.
- Check the bar at the breakpoint before the web font has loaded too: the fallback font can be wider.
