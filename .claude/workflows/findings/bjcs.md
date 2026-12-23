# bjcs

Biblioteca Județeană „Paul Iorgovici” Caraș-Severin, Reșița. Romanian only. Official site: https://www.bjcs.ro
Read on 22 December 2026. `/robots.txt` allows the pages used; requests were kept over a second apart.

## Menu

Original: Acasă; Despre noi (Documente proprii); Servicii; Evenimente; Noutăți; Contact, as a button.

| Original | New place |
| --- | --- |
| Acasă | the logo, and "Acasă" in the footer |
| Despre noi | dropdown: `/despre-noi`, `/colectii` (split from the same page), `/despre-noi#conducere` |
| Documente proprii | `/documente-proprii`, in the same dropdown; every document is a link to the official file |
| Servicii | dropdown: `/servicii`, `/conditii-de-inscriere`, `/colectii#banatica`, `/servicii#intrebari`, eBibliophil catalogue |
| Evenimente | `/evenimente`, 11 past events with their own pages; the full list, programmes and galleries link to the official archives. The 2025 „Dis-moi dix mots” edition is a link to its results list, not an event page |
| Noutăți | `/noutati`, every announcement since October 2024, linked to the official site |
| Contact | `/contact`, the only highlighted button |

"Servicii" has a dropdown here: it also holds the registration conditions.
The contact form is replaced by a mail link, since nothing can be sent from these sites.

## Questions for the library

- Filiala „Lunca Bârzavei”: are the address Str. Făgărașului 18C, the phone 0255 254 679 and the hours of the general timetable right? They are marked "de confirmat".
- Secția Germană: is it open Monday to Wednesday 10–18? The contact page is used.
- Secția Franceză: is the number 30–32? The contact page is used.
- Computers: is the limit one hour a day? The current questions and answers are used.
- 1868, 1952 and 1974 are shown as three different events (public library, present library, county library). Is that right? 1995 for the German section follows from its 20th anniversary in October 2015.
- Is printing offered, and with which tariffs?
- Upcoming events?
- Hours at Christmas, New Year and on other public holidays? The front page says "program neanunțat" on legal holidays.
- Current size of the collections?
- Current address of the digital collection „Banatul de Munte la Centenarul Marii Uniri”?
- Public service rules; loan rules for audio-video?
- Budget, reports, procurement and asset declarations?

## Sources

- 2014, decision no. 42 of 27 February on the present name: art. 3 of the regulation approved in 2024 (scanned PDF, page 1, linked from `/documente-proprii`).
- „Dis-moi dix mots” 2023: award on 19 May, from the later poster.

A `note` in a section's `hours` also puts "de confirmat" next to it on the front page.

## What to edit for what

- Hours, phones, addresses: `content/sections/*.json`. They feed the front page and `/contact`. `hours.week` starts on Monday; `hours.periods` are announced changes and disappear once they are over.
- Announcements: `content/globals/news.json`, newest first. Events: `content/events/*.json`.
- Some texts contain word joiners (U+2060) around hyphens, so "Caraș-Severin" does not break. Keep them when copying a sentence.

## Style

Colours from the logo: `#0097e6`, darkened to `#0069a8` for text and buttons, and `#2f3640`. Schibsted Grotesk, which has ș and ț.
The motif is the four rising strokes of the logo, redrawn as paths in `src/bjcs/Mark.tsx`: in the header and on the first screen, where the photo sits behind the last stroke.

## For the next site

- Read the posters: they carry the date, time and place.
- `tabular-nums` in Schibsted Grotesk gives the full stop a full digit width, so "8.00" falls apart. Use proportional figures.
- The code comes from `site/bjdb`, which was faster than restyling the template. `Header/Component.tsx` and `Footer/Component.tsx` here are simpler and take a flat dropdown.

## Images

Linked from www.bjcs.ro: photos and posters under `wp-content/uploads/`. Made here: `public/favicon.svg` (logo strokes) and `public/og.jpg` (share image with the relief of Paul Iorgovici). Photos with recognisable children were left out, and pupils' names from result lists are not repeated.
