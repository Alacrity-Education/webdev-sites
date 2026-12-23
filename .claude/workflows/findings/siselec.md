# siselec

Source: https://siselec.ro/ (Romanian only, footer dated 2008, read in December 2026).

## Menu

| Original | Here |
| --- | --- |
| DESPRE NOI (`about.php`, same text as the home page) | `/despre-noi`; the logo leads to `/` |
| SERVICII SI EXPERTIZA (`services.php`) | dropdown "Servicii și expertiză", first link "Toate serviciile" = `/servicii` |
| - Instalatii electrice (`services-systems.php`) | `/servicii/instalatii-electrice` |
| - Automatizari Industriale (`services-automations.php`) | `/servicii/automatizari-industriale` |
| - Tablouri Electrice (`services-panels.php`) | `/servicii/tablouri-electrice` |
| - Expertize electrice / Bilanturi energetice (`services-expertise.php`) | `/servicii/expertize-bilanturi-energetice` |
| CONTACT (`contact.php`) | `/contact`: two phone numbers, e-mail, contact person, address. No form |

The four service pages were a side menu inside "Servicii si expertiza"; here they are its dropdown.

The "Parteneri" sections of the electrical and automation pages each name three companies, as on the original; the lists differ.

## Open placeholders

- ANRE attestation and quality certificate: type or edition, number, validity (`/despre-noi`).
- Reference projects and the company's own photos (`/despre-noi`).
- Working hours, area served, legal name, CUI and trade register number (`/contact`).

## Choices

- "SRL" is not on the company's site, so the pages say "Siselec".
- siselec.ro names ISO 9001:2000, without a certificate number. The pages do not repeat it; the certificate is a placeholder.
- The distribution company is called ELECTRICA S.A., as there, with an invitation to ask which operator applies. siselec.ro names ARCE for energy balances; the page says only that they are regulated and that the company can be asked about today's duties.
- Suppliers and partners are plain text, as named there, with a request to phone for the current list. The supplier list ends with "etc." and leaves out Siemens, which the automation page names.
- The information box about European Union programmes concerned the original website itself and is not carried over.
- Urgent repairs are listed for medium voltage only, as on the original. No 24-hour service is claimed.
- No photo is linked: the first screen is a drawing. Photos of the company's own work are a placeholder.

## For the next site

- First screen as a single-line wiring diagram in HTML and CSS (`src/components/Circuits.tsx`, `Symbols.tsx`): the bar carries one circuit per service, each a link. It turns to a vertical bar below 900 px. Wires are 3 px, so the symbols have odd widths; with even widths the joints were half a pixel off.
- The share image `public/images/siselec-schema.png` is a capture of that drawing.
- The logo was redrawn by hand: the mark is point-symmetric, the letters are strokes.
