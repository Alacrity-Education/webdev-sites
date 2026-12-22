# traditiiclujene: findings

Site: Centrul de Cultură și Artă „Tradiții Clujene”, Cluj-Napoca. Romanian only (the original has one language).
Source: https://traditiiclujene.ro/ , read on 22 December 2026. robots.txt allows all robots, no crawl delay.

## Original menu and where each item went

| Original item | Here |
|---|---|
| Anunțuri (first in the bar, and again under Despre noi) | Despre noi ▾ `/anunturi`, job competitions grouped by post |
| evenimente ▾ Acasă | The emblem and name, `/` |
| evenimente ▾ Manifestări, Expoziții | Evenimente ▾ `/evenimente`, `/expozitii`, plus a link to the official archive |
| cercetare ▾ Pași prin timp, Tradiții vii, Biserici de lemn clujene | Cercetare ▾ `/cercetare`, `/cercetare/pasi-prin-timp`, `/cercetare/traditii-vii`, `/cercetare/biserici-de-lemn` |
| Radio | The one highlighted button, `/radio` |
| educație | `/educatie` |
| editura ▾ Toate, Cărți & Albume, Periodice, Audio, Video | Editura ▾ `/editura` and four pages under it |
| orchestra | `/orchestra` |
| F-DE ▾ Info, Albume, Premiile | F-DE ▾ `/f-de`, `/f-de#albume`, `/f-de#premii` |
| Despre noi ▾ Despre noi, Contact, Personal | Despre noi ▾ `/despre-noi`, `/contact`, `/despre-noi#personal` |
| Despre noi ▾ Declarații, Legislație, Situații financiare, Achiziții | Despre noi ▾ sections of `/informatii-publice` |
| Despre noi ▾ Politica de Confidențialitate | Link to the official page |
| Despre noi ▾ ARHIVA (2010–2020) | Not included; the owner has to confirm its address |
| Footer: internal rules, organisation rules, code of ethics, E-consultare, open government centre | `/informatii-publice` |
| Home slide „Căutăm voluntari” | „Ia parte” on the home page, with the e-mail address and a placeholder |
| orchestra: Componență, Istoric | Sections of `/orchestra` |

Nine items became seven and one button: Anunțuri was listed twice, Radio is the button.

## Open placeholders (yellow „De completat” on the pages)

- Opening hours for the public (office hours, 8 to 16, come from the 2026 internal rules)
- Orchestra members: the official list is shown; to confirm after the November 2026 competition
- What volunteers do and how they sign up
- Up-to-date staff list, after the 2026 job competitions (only the manager, chief accountant and conductor are named)
- F-DE 2026: results and exhibition date

No upcoming event was published on 22 December 2026; the site says so and shows the 22 events of 2026.

## Differences between official pages, and what was used

- Name: older pages and documents carry the name used until 2025. The new name is used; the old one is mentioned once on `/despre-noi`.
- „etajul VI, aripa de vest”: the job notices give the seat this way („etaj 6, aripa de Vest”). „77 de biserici”: the text of the leaflet page.
- Phone: the contact page gives the mobile number, the 2026 organisation rules also give the landline 0264 597 781. Both are on `/contact`.
- The Feleacu notice names another music director for that evening. Elsewhere in 2026 the conductor is Tudor Căucean.
- Târgușor church: the article gives three possible dates, so the card says „datare disputată”.
- „Pledorie” on the book page, „Pledoarie” on its cover. The cover is right.
- Brâul nr. 14 has the address `/braul-nr-13-2/`.

## Images

- All photos, covers and posters are linked. The only copies are the emblem (`public/emblema.webp`) and the favicon.
- Left out because a child or a young person can be recognised: covers of Brâul 3, 6, 9, 10, 11, 15, 16, of Cultura tradițională vol. II, Tineri folcloriști vol. 2 and one film. A plain cover with the title stands in.
- Three more covers (Cultura tradițională vol. I, Obiceiuri de iarnă, Aurel Ciceoan) also have the plain cover: small faces in a crowd, or a picture larger than a card needs.
- Posters that show a child or list young performers by name are replaced by a card with the date. Young performers are not named in the texts either.
- Church photos: Nicu Cherciu, credited on the pages.

## How this branch is built

The template's CMS layer and blocks were deleted; plain React and one stylesheet, 0 `tsc` errors.

| To change | Edit |
|---|---|
| Menu, contact details, documents, job announcements, past exhibitions | `src/site/facts.ts` |
| An event | `content/events/<date>-<slug>.json` |
| Books, magazine, audio, video | `content/globals/editura.json` |
| Wooden churches | `content/globals/biserici.json` |
| Colours, type, layout | `src/site/site.css` |

- An event file with a future date moves under „Urmează” by itself. Change `CHECKED` in `facts.ts` when the official site is read again.
- The radio player comes from radio.co and loads only after a click.

## For the next site

- Put word joiners only in visible text. One inside a Google Maps address made the link fail. `joined` in `src/site/content.ts` skips the address fields; `pageMeta` removes them from titles.
- Open every page you link to and read its text: a page can load normally and hold only a title.
- Check buttons inside the original pages too. The orchestra page has its own two-part menu.
- `font:` resets `font-variant-numeric`. Set `lining-nums` after it, or fonts such as Alegreya Sans show old-style figures in dates and phone numbers.
- WordPress keeps smaller sizes beside each upload (`-768x…`, `-1024x…`). Compute the height, check the address with a HEAD request, and link that size: no copies needed.
- A photo with a plain sky can hold the title on wide screens. On phones, continue the sky colour above the photo and fade the photo's top with `mask-image`.
- Event notices often list young performers. Read the names on posters before linking them.
- A tool that converts CMYK covers can show wrong colours; trust the browser.
