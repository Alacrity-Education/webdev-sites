# bjcs

Biblioteca Județeană „Paul Iorgovici” Caraș-Severin, Reșița. Romanian only. Official site: https://www.bjcs.ro
Read on 22 December 2026. `/robots.txt` closes only `/wp-admin/`; requests were kept over a second apart.

## Menu

Original: Acasă; Despre noi (Documente proprii); Servicii; Evenimente; Noutăți; Contact, as a button.

| Original | New place |
| --- | --- |
| Acasă | the logo, and "Acasă" in the footer |
| Despre noi | dropdown: `/despre-noi`, `/colectii` (split from the same page), `/despre-noi#conducere` |
| Documente proprii | `/documente-proprii`, in the same dropdown; every document is a link to the official file |
| Servicii | dropdown: `/servicii`, `/conditii-de-inscriere`, `/colectii#banatica`, `/servicii#intrebari`, eBibliophil catalogue |
| Evenimente | `/evenimente`, 11 past events with their own pages; the full list, programmes and galleries link to the official archives. The 2025 „Dis-moi dix mots” edition has only a results list, so it is a link, not an event page |
| Noutăți | `/noutati`, every announcement since October 2024, linked to the official site |
| Contact | `/contact`, the only highlighted button |

"Servicii" had no dropdown originally. It has one here because the registration conditions exist as an official page outside the menu.
The contact form is replaced by a mail link, since nothing can be sent from these sites.

## Choices between official sources

- Filiala „Lunca Bârzavei”: address Str. Făgărașului 18C and phone 0255 254 679 come from the 2023 reading club post, hours from the general timetable. The contact page repeats the Banatica details under this heading, and a 2022 poster prints 0255 254 676. Marked "de confirmat".
- Secția Germană: contact page (Monday to Wednesday 10–18), not the older timetable (Monday and Tuesday 10–18).
- Secția Franceză: number 30–32, as on the contact page; other pages say 30, 31 or 32.
- Computers: one hour a day, from the current questions and answers; an older page says at least one hour.
- 1868, 1952 and 1974 are three different events (public library, present library, county library), all shown. 1995 for the German section follows from its 20th anniversary in October 2015.
- 2014, decision no. 42 of 27 February on the present name: art. 3 of the regulation approved in 2024 (scanned PDF, page 1, linked from `/documente-proprii`). A text search of the official site does not find it.
- „Dis-moi dix mots” 2023: award on 19 May, from the later poster; the first announcement said 9 May.
- Printing: the 2024 regulation mentions it, with tariffs; an older services page says no printing. Left as a placeholder.

## Open placeholders

- Upcoming events.
- Hours at Christmas, New Year and on other public holidays. The front page says "program neanunțat" on legal holidays.
- Address, phone and hours of Filiala „Lunca Bârzavei”. A `note` in the section's `hours` also puts "de confirmat" next to it on the front page.
- Current size of the collections (the published figures are from January 2012 and are dated as such).
- Current address of the digital collection „Banatul de Munte la Centenarul Marii Uniri”.
- Printing and tariffs; public service rules; loan rules for audio-video.
- Budget, reports, procurement and asset declarations.

## What to edit for what

- Hours, phones, addresses: `content/sections/*.json`. They feed the front page and `/contact`. `hours.week` starts on Monday; `hours.periods` are announced changes and disappear once they are over.
- Announcements: `content/globals/news.json`, newest first. Events: `content/events/*.json`.
- Some texts contain word joiners (U+2060) around hyphens, so "Caraș-Severin" does not break. Keep them when copying a sentence.

## Style

Colours from the logo: `#0097e6`, darkened to `#0069a8` for text and buttons, and `#2f3640`. Schibsted Grotesk, which has ș and ț.
The motif is the four rising strokes of the logo, redrawn as paths in `src/bjcs/Mark.tsx`: in the header and on the first screen, where the photo sits behind the last stroke.

## For the next site

- Posters often carry the date, time and place that the post itself leaves out, and sometimes a later date than the text.
- `tabular-nums` in Schibsted Grotesk gives the full stop a full digit width, so "8.00" falls apart. Use proportional figures.
- The code comes from `site/bjdb`, which was faster than restyling the template. `Header/Component.tsx` and `Footer/Component.tsx` here are simpler and take a flat dropdown.

## Images

Linked from www.bjcs.ro: photos and posters under `wp-content/uploads/`. Made here: `public/favicon.svg` (logo strokes) and `public/og.jpg` (share image with the relief of Paul Iorgovici). Photos with recognisable children were left out, and pupils' names from result lists are not repeated.
