# nordikgroup

Prototype for Nordik Group SRL, freight forwarder and customs broker in Slatina, Olt. Source: https://nordikgroup.ro/ (five Romanian pages), read on 23 December 2026. `robots.txt` allows everything. There is no terms page; the footer says "Copyright © 2009 Nordik Group SRL".

## Original menu

Flat, five items, in a left column.

| Original item | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre noi | `/despre-noi` |
| Servicii, one page with four sections linked from the home page | "Servicii" group; its page is `/servicii` |
| - Casa de expeditii | `/servicii#expeditii` |
| - Comisionar in vama (with temporary storage and warehousing) | `/servicii#vama` |
| - Agent P.D.T INTRASTAT | `/servicii#intrastat` |
| - Agent curierat rapid | `/servicii#curierat` |
| Galerie foto | `/galerie-foto`, all eight photos |
| Contact | `/contact`: phone, e-mail, fax, address. The form is replaced by an e-mail with headings |
| Adrese utile (side box) | "Adrese utile" on `/contact` |

- The home page and "Despre noi" also exist in English; the services, gallery and contact pages do not. The prototype is in Romanian only; the footer links to the English home page.
- Left out of "Adrese utile": the currency converter, corpus.org and artri.ro (no page of that content opened), ancesiac.ro (the domain now leads to a domain seller) and the DoingBusiness address for the forwarders' union (it opens a general page).
- `customs.ro` and `wcoomd.org` refuse ClaudeBot in `robots.txt`, so these links were not opened. `mfinante.gov.ro` and `www.intrastat.ro` did not answer our requests. Open these four by hand.
- The customs authority is shown under its present name, Autoritatea Vamală Română.

## Facts and choices

- Phone, fax, e-mail and address come from the picture at the top of every page. The street is written "Cireasov" there; the ș is ours.
- The trade register number J28/221/2001 comes from the company's sign in the first gallery photo.
- That photo shows the sign in front of the building lettered "Vama Slatina". The site does not say the office is there, so neither do we.
- The contact page has names and mobile numbers for forwarding, courier work and Intrastat, none for customs. They are not copied; `/contact` links to that page.
- Courier times (pick-up in 15–30 minutes, delivery in 24 hours or by 10 in the morning) are undated and stand under a request to phone.
- "Over 20 years of experience" is undated and is left out.
- The Intrastat section keeps the definition and who must declare. Laws, regulations and thresholds are left out, because they change.
- The header picture with a truck is a montage, so it is not used as the company's fleet. The warehouse photo stands only in the gallery, without a claim about whose warehouse it is.
- The logos AEO, IQNet and SRAC ISO 9001 are shown as on the site, with a request to ask for the certificates in force.
- The list of what to say in an enquiry is ours.

## Pictures and drawing

- The eight photos (600 x 450) and the certificate strip are linked.
- `public/brand/logo.svg` is our tracing of the logo in the header picture, in one colour, as on the company's signs. The favicon and the share image are made from it.
- The blue is that of the office walls and the staff's vests. The thick bar in the customs steps is the long bar of the logo's G.

## Open placeholders

- Opening hours, postcode, tax code (CUI).
- Numbers and validity of the certificates.
- Address and size of the warehouses.
- Courier prices and the address of the parcel tracking page.
- Number and type of the company's own vehicles (not marked on a page).

## For the next site

- A logo with a white outline and a halo can still be traced: enlarge it, separate the colours, drop the outline with ImageMagick's `connected-components`, and trace the rest with `potrace`.
- Request every old "useful link" and read the start of the page: a parked domain answers 200.
