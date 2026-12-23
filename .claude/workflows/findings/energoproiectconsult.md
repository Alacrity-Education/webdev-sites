# energoproiectconsult (Energo Proiect Consult SRL, electrical design, Pitești)

Official site: https://energoproiectconsult.ro/, read on 23 December 2026. Romanian. Blue and tan from the
logo, Barlow. First screen: the firm's photograph of a pylon, which fades to white and needs no frame.

## Original menu and where each item went

Flat, so this one is flat too. Same labels and order.

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii`: the ten services in four groups (`#studii`, `#proiecte`, `#autorizatii`, `#consultanta`) |
| Certificate | `/certificate`: `#anre`, `#iso-9001`, `#iso-14001`, then the quality policy |
| its buttons "vizualizare certificate" and "vizualizare atestat ANRE" | the same page: small copies of the scans, and links to the full ones |
| Referinte | `/referinte` |
| Contact | `/contact` |

## Questions for the firm

- Opening hours? (placeholder on `/contact`)
- Years of the works, and own photos of works? (placeholder on `/referinte`)
- Current annual visas of the ISO certificates and of the ANRE attestation?
- Is 0348 434 276 used for both telephone and fax?
- May the list of clients be shown in full, and is it complete?

## Choices

- Numbers and dates of the attestation and certificates come from the scans. The ISO certificates carry
  their expiry dates (28.02.2027 and 21.04.2027): change `/certificate` and the home page when they are renewed.
- Client names as published, without "SC".
- The pylon photographs have no captions, so they are not presented as the firm's own works.
- The slogan on `/despre-noi` is the one in the firm's page header.
- The map link searches for the street, and its label says so.

## For the next site

- `src/blocks/Scheme.tsx`: five drawings of 240 x 200 that join into one on wide screens and become a list on
  phones. Supports stand at a quarter and three quarters of each drawing, so every join falls mid-span.
- `public/logo.svg`: the name as outlines, with a white edge that opens the ring behind the letters.
- `Papers` in `src/blocks/Simple.tsx`: data of a certificate beside its scan.
- With six short items, a logo of 264 px and a phone button, the menu fits from 1180 px.
