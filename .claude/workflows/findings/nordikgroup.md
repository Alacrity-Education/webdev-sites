# nordikgroup

Prototype for Nordik Group SRL, freight forwarder and customs broker in Slatina, Olt. Source: https://nordikgroup.ro/.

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

- The prototype is in Romanian; the footer links to the English home page.
- "Adrese utile" keeps the authorities and the car register.
- The customs authority is shown under its present name, Autoritatea Vamală Română.

## Facts and choices

- Phone, fax, e-mail and address come from the top of every page.
- The trade register number J28/221/2001 comes from the company's sign in the first gallery photo.
- `/contact` shows the phone numbers by department, without names of staff. For customs, visitors call the main number.
- Courier times stand under a request to phone.
- The Intrastat section keeps the definition and who must declare. Laws and thresholds are left out, because they change.
- The logos AEO, IQNet and SRAC ISO 9001 are shown with a request to ask for the certificates in force.
- The list of what to say in an enquiry is ours.

## Pictures and drawing

- The eight photos (600 x 450) and the certificate strip are linked.
- `public/brand/logo.svg` is our tracing of the logo in the header picture, in one colour, as on the company's signs. The favicon and the share image are made from it.
- The blue is that of the office walls and the staff's vests. The thick bar in the customs steps is the long bar of the logo's G.

## Questions for the firm

- Opening hours, postcode, tax code (CUI)?
- Number and validity of the customs broker's authorisation and of the certificates?
- Is there a direct number for customs?
- Address and size of the warehouses?
- Courier prices and the address of the parcel tracking page?
- Number and type of the company's own vehicles?

## For the next site

- A logo with a white outline and a halo can still be traced: enlarge it, separate the colours, drop the outline with ImageMagick's `connected-components`, and trace the rest with `potrace`.
