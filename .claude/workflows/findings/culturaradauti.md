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

## Questions for the house

- Moroșenii vă colindă: 18:00 or 19:00? 18:00 is shown, with a placeholder.
- Klavier Art Duo Festival: is it 19–22 November? 19–22 is used.
- Which courses are offered now? Those of 2023 and of 2016–2017 are shown, each under its year.
- Hall: 500 seats at the opening in 1958, 430 today? Both are shown, each with its date.
- Construction started in 1937 and teachers' contributions were approved in 1944: both right?
- Is 0230 561 735 the ensemble's landline? It is used.
- When was one Arcanul recording made? 2015 is used, from the video itself.
- Which are the ensemble's hours? They are shown with their source, to be confirmed.
- Opening hours and box-office hours; usual ticket prices?
- Events after 18 December 2026; dates of Arcanul 2027?
- Courses, timetable and fees for 2026–2027; next audition for the ensemble?
- Hall: accessibility, equipment, hire terms?
- Current management and staff; who leads the ensemble, exact rehearsal times, the choir's current members?
- Latest awards and recordings?

The second "Cipru 2014" video is described as an interview programme.

## For the next site

- Take the year of a linked video from its own description or publishing date, not from the page that lists it.
- Check what pictures and sliders link to: the hall's 360° tour opens from one.
- Of the mobile numbers, the one on the contact page, 0745 868 930, is shown.
- Compare the date field of the events plugin with the text and the poster.
- WordPress sizes: `/wp-json/wp/v2/media?search=<file name>&_fields=source_url,media_details`. When that finds nothing, the `srcset` of the event page has them.
- An announcement proves what was planned, so the past list is called "Din programul", not "Au avut loc".
