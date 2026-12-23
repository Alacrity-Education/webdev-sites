# umanserv

Official website: https://umanserv.ro/ (read 23 December 2026, Romanian only). Code taken from `saviermedical` and cut down.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| acasa | `/` |
| despre noi | `/despre-noi`: team, vehicles (`#parc-auto`), equipment (`#dotare`) |
| primul ajutor | `/primul-ajutor` |
| servicii | `/servicii`, grouped by what a visitor needs; the request form is a link to the official site |
| sfatul medicului | not in the menu until there is text for it; telephone advice is listed under `/servicii#alte` |
| contact | `/contact`; the contact form is a link to the official site |
| Home: Parcul auto (slideshow) | `/despre-noi#parc-auto` and `#dotare` |
| Footer: Politica cookies | link in the footer |

## Questions for the owner (gaps marked on the page)

- Which street address, e-mail address and phone hours should be shown?
- Which of the four phone numbers should come first? Is the fax still used?
- Which services from the list are offered now, and at what prices?
- Which laboratory analyses the samples taken at home?
- Is the dispatch service with medical advice by phone available, and at which hours?
- What should "Despre noi" say about the firm and the team?
- Do you want an updated first aid guide, reviewed by the firm's doctors?
- Are there newer and larger photos of the ambulances?

## Sources

- Phones and fax: `index-5.html`. Services: `index-3.html` and the detailed list linked there. What to prepare for a call: the fields of the request form.
- Team, equipment and "decența pacienților": the home page. Equipment names: the captions of the slideshow.
- Photos carry the server date 29 May 2008, so the pages say "publicate în 2008".

## For the next site

- The photos are 350 px wide. They are linked as they are and never enlarged; the first screen uses a drawing of the van instead (`src/components/Van.tsx`), made after `5.jpg`. Its lettering uses the page font, so the SVG must stay inline.
- The logo was traced from a 174 px GIF: enlarged 16 times, thresholded, `potrace`; the star is drawn as three rectangles.
- `contact.phones` is a list; `contact.phone` is the one shown in the header.
- The menu breakpoint is 1024 px for five short items.
