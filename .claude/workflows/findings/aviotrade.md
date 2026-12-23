# aviotrade (Aviotrade Service, Bucharest)

Source: https://aviotrade.ro/. Small site in English, no second language.
The Copyright page allows copying and distributing the information without permission.

## Original menu (flat, no groups) and where it went

| Original | Here |
| --- | --- |
| Home ("Why us") | `/`, section "Why us" |
| Capabilities ("What we do") | `/capabilities`, one section for each of its four headings |
| Certification | `/certification`, the certificate as text and as linked page pictures |
| Contact | `/contact`; the message form stays on the official site and is linked |
| Privacy Policy, Copyright (footer) | `/privacy-policy`, `/copyright`, in the footer |

## Choices

- Code skeleton from `site/agrimex`; own blocks: `Names`, `Scans`, `Split` with facts; own first screen (`src/components/Aircraft.tsx`).
- Logo traced from the banner: the letters with potrace, the thin lines redrawn by hand. The first screen repeats its motif, an aircraft under a compass arc.
- The labels on the drawing are families of parts from the Capabilities page. Phones show the drawing without them.
- Certificate facts come from the certificate: No. DPA – 30 / 2007, issue 6 of 8 December 2026, valid until 28 November 2028.
  It covers civil products, so it is not mentioned beside military parts.
- Maintenance work is done with local organizations, so the page asks visitors which organization holds the approvals.
- The address with building and floor is the one on the certificate; the postal code is from the Contact page.
- The certificate pages are linked from the official site and are never enlarged.

## Placeholders

- E-mail address, office hours, AOG contact (`/contact`).

## For the next site

- The font B612 has only `latin` in Google Fonts: fine for English, not for Romanian (no ș, ț, ă).
- `text-anchor: end` in an SVG counts a trailing space, which moves the line.

## Questions for the company

- Which e-mail address, office hours and AOG contact should be shown?
- Which form of the name should be used, "Aviotrade Service" or "Aviotrade Services"?
- Should an ISO 9001 certificate be shown beside the RCAA approval?
- Which aircraft types and which maintenance offer should be shown?
- Which organizations do the maintenance work, and which approvals do they hold?
- Are there photos of the office, the stock or the team?
