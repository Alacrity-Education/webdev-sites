# culturaradauti: Casa Municipală de Cultură Rădăuți

Sources, read 2026-12-22: https://culturaradauti.ro/ (events and the network), https://c.culturaradauti.ro/ (the institution) and the home and contact pages of the network's other six sites. Every `robots.txt` allows everything but the calendar's export addresses. Romanian only.
Live: https://culturaradauti.webdev.alacrity.ro

## Menu

Two official sites, each with its own menu. The one here follows the institution's (`c.`), and takes the events list and the network's dropdown from the main site.

| Original | Here |
| --- | --- |
| Despre > Istoric | `/istoric` |
| Despre > Sala de spectacole | `/sala-de-spectacole` |
| Despre > Cinema 3D | external link, same place |
| Formații > Ansamblul Florile Bucovinei | `/ansamblul-florile-bucovinei`, with a link to its own site |
| Formații > Corala Sfântul Leontie | `/corala-sfantul-leontie` |
| Activități și evenimente > Turnee, spectacole (arhiva video) | `/arhiva-video`: links to the recordings on YouTube |
| Activități și evenimente > Festivalul Arcanul | `/festivalul-arcanul`, with a link to its photo albums |
| Evenimente culturale (main site) | `/evenimente`, first in "Activități și evenimente" |
| Cursuri | `/cursuri` |
| Contact (both sites) | `/contact`, the highlighted button |
| Casa de Cultură (main site), CulturaRadauti (`c.`) | the logo; both sites are linked from the menu or the footer |
| Site-uri CulturaRadauti | the same dropdown, seven external links |
| Home: Ecouri în presă | `/evenimente#presa` |
| Home: Diagrama sălii | `/sala-de-spectacole` |
| Hall pages: 360° tour | button on `/sala-de-spectacole`, external |
| Contact form | e-mail links with a ready subject |

## How the site is built

- `src/blocks/RenderBlocks.tsx` maps `blockType` to `src/blocks/site/`. Types and readers are in `src/components/site/`.
- An event is one file in `content/events/`. `tickets` gives a button that disappears the day after `end`. The event moves to the past list by itself, in Romanian time.
- The "checked on" date is in the `Nothing` box in `src/components/site/EventList.tsx`.
- Phone, e-mail and Facebook: `content/globals/footer.json`. Some page texts repeat the phone and e-mail.
- The menu becomes the phone list below 1160 px (`site-menu.css`).
- Style: the dark red of the logo, Cabin, near-white. The motif is the curtain's edge under the header (`public/cortina.svg`). `public/sigla.svg` is the official vector mark, cropped.
- `public/harta.svg` is drawn from OpenStreetMap data.

## Images

Linked from the official sites, with the sizes they already serve as `srcset`. Copies in `public/`, only where changed:

| File | Change |
| --- | --- |
| `40-afis-morosenii`, `42-afis-istorie`, `43-afis-parkinjazz` | cropped above the mobile numbers |
| `41-afis-klavier` | over 1 MB before; cropped to the first three evenings |
| `44-afis-zilele` | cropped to the title |
| `og.jpg` | cropped from the hall photo |

## Where the official pages disagree

| Subject | Sources | Here |
| --- | --- | --- |
| Moroșenii vă colindă, time | 18:00 (text, poster), 19:00 (date field) | 18:00, with a placeholder |
| Klavier Art Duo Festival, dates | 19–22 November (text, poster), 9 November (date field) | 19–22 |
| Courses | poster of 2023, page of 2016–2017 | both, each under its year |
| Hall | 500 seats at the opening in 1958, 430 today | both, each with its date |
| Construction | started in 1937; teachers' contributions approved in 1944 | as published, by year |
| The ensemble's landline | 0230 562 565 on its own site, which is the museum's number; 0230 561 735 elsewhere | 0230 561 735 |
| Second "Cipru 2014" video | listed as a performance, is a television interview | described as an interview programme |
| One Arcanul recording | the video itself says July 2015 | 2015 |
| The ensemble's hours | only on its own contact page, undated | shown with that source, to be confirmed |

## Open placeholders

- Opening hours and box-office hours; usual ticket prices.
- Events after 18 December 2026; dates of Arcanul 2027.
- Courses, timetable and fees for 2026–2027; next audition for the ensemble.
- Hall: accessibility, equipment, hire terms.
- Current management and staff; confirmation of the ensemble's leaders; exact rehearsal times; the choir's current members.
- Awards after 2012; recent recordings.

## For the next site

- Take the year of a linked video from its own description or publishing date, not from the page that lists it.
- Check what pictures and sliders link to: the hall's 360° tour opens from one.
- Mobile numbers appear on the official pages and posters without saying whose they are. The one on the contact page, 0745 868 930, is shown; the others are left out.
- The date fields of the events plugin can differ from the text and the poster. Compare all three.
- WordPress sizes: `/wp-json/wp/v2/media?search=<file name>&_fields=source_url,media_details`. When that finds nothing, the `srcset` of the event page has them.
- An announcement proves what was planned, so the past list is called "Din programul", not "Au avut loc".
