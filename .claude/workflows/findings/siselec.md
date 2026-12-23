# siselec

Source: https://siselec.ro/ (Romanian only, read in December 2026).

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

The "Parteneri" sections of the electrical and automation pages each name two companies.

## Questions for the company

- ANRE attestation and quality certificate: which type or edition, number and validity (`/despre-noi`)?
- Which reference projects may be shown, and can the company send its own photos (`/despre-noi`)?
- What are the working hours, area served, legal name, CUI and trade register number (`/contact`)?

## Choices

- The pages say "Siselec".
- The ISO certificate is a placeholder.
- The pages say "operatorul de distribuție", with an invitation to ask which one applies. For energy balances they say that they are regulated and that the company can be asked about today's duties.
- Suppliers and partners are plain text, with a request to phone for the current list. Klockner Moeller and LG Industrial Systems are not listed.
- The information box about European Union programmes is not carried over.
- Urgent repairs are listed for medium voltage only, as on the original. No 24-hour service is claimed.
- The first screen is a drawing.

## For the next site

- First screen as a single-line wiring diagram in HTML and CSS (`src/components/Circuits.tsx`, `Symbols.tsx`): the bar carries one circuit per service, each a link. It turns to a vertical bar below 900 px. Wires are 3 px, so the symbols have odd widths; with even widths the joints were half a pixel off.
- The share image `public/og.jpg` is a capture of the first screen.
- The logo was redrawn by hand: the mark is point-symmetric, the letters are strokes.
