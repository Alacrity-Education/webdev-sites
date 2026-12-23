# etnografiemaramures: findings

Site: https://etnografiemaramures.webdev.alacrity.ro, branch `site/etnografiemaramures`. Official site: https://etnografie-maramures.ro (the `www` and `http` addresses redirect there), read on 22 December 2026. Romanian only.

## Where things are

| To change | Edit |
| --- | --- |
| A house, gate or church of Muzeul Satului | `content/monuments/NN-<slug>.json`. `zone` places it on `/muzeul-satului`, `order` sorts it. `note` shows a box with something the museum must confirm |
| Opening hours, prices, free entry | `content/globals/visit.json`; the line about today is in `src/components/Today.tsx` |
| Events | `content/events/<date>-<id>.json`, where `id` is the official event number |
| Articles (Povești din sat, Obiecte cu poveste, temporary exhibitions) | `content/articles/`, by `group` |
| Publications, documents, virtual tours, gallery and films, older articles of Obiecte cu poveste | `content/globals/publications.json`, `documents.json`, `tours.json`, `multimedia.json`, `older-objects.json` |
| Menu (the footer uses the same data) | `content/globals/header.json` |
| Phone, e-mail, address, date of the last check (`CHECKED`) | `src/site/meta.ts` |
| Colours, spacing | `src/app/globals.css` |

## Original menu and where each item went

| Original | Now |
| --- | --- |
| Acasă | logo |
| Despre noi | group "Despre noi", page `/despre-noi` ("Despre muzeu") |
| Muzeul Satului | `/muzeul-satului`, plus one page for each of the 63 entries that were at the bottom of the home page |
| Secția Pavilionară | `/sectia-pavilionara` |
| Informaţii de interes public | `/informatii-de-interes-public`; every document is a link to the official site |
| Informaţii utile | `/informatii-utile`, also the highlighted button "Program și tarife" |
| Expoziţii | group "Expoziții", page `/expozitii` |
| Povești din sat, Obiecte cu poveste | `/povesti-din-sat` (all 7), `/obiecte-cu-poveste` (all 36: nine with a photo, the others as a list); the articles open on the official site |
| Multimedia | `/multimedia` |
| Tur virtual | `/tur-virtual`; the six tours open on the official site |
| Evenimente | `/evenimente`: the whole 2026 calendar, each linked (21 entries; the conference and its workshop are shown as one) |
| Calendar | external link in "Evenimente" |
| Catalog online | `/catalog-online`, with the link to Qulto |
| Publicații | `/publicatii` |
| Consiliul Județean, terms, privacy | footer |
| Visitors' impressions | left out: handwritten pages that may carry names |
| Contact page | `/informatii-utile#contact` |

## Questions for the museum

- Holiday hours 2026–2027; the day the season changes (April and October are in both); prices for 2026 and 2027?
- Public transport, parking, wheelchair access, length of a visit?
- When does the pavilion building reopen; photos of the ceramics exhibition?
- Upcoming events?
- Photos: Crucea de răspântie, Fierăria Giulești, Oloinița Larga, Complexul de mori. Descriptions: Crucea de răspântie, Complexul de mori, Găbănașul Tămaia, Troița Centenar. Date of Casa Danciu?
- Opening days and hours: every day, or Tuesday–Sunday 10–18 and 9–16 (in winter 8:00–16:00)? The site uses the February 2026 poster and the footer.
- Was the concert of 21 December 2026 held in the pavilion building?
- Which dates are right for Casa Săcel, Casa Hovrila, Casa Școală Șomcuta Mare, Casa Firiza, Cotețul Ungureni and Găbănașul Costeni? Does Găbănașul Ungureni come from Cupșeni? What are the dimensions of Șura Lăpuș? Each page shows a box about it.

## For the next site

- The official lists show one page at a time. Ask `/wp-json/wp/v2/categories` for the real number of posts, and `/wp-json/tribe/events/v1/events?start_date=…` for the whole calendar.
- State service facts with their date: card payment is known from an announcement of June 2020.
- Look at the small print of posters: opening hours can be there.
- WordPress sites often publish `/wp-json/wp/v2/`: a few requests give every page, project and photo size.
- The original already has a 510 × 382 version of each photo. Cards use it (`thumb` in `content/media/`), pages use the full one, so nothing had to be copied.
- Normalise titles read from the API with NFKC before comparing or sorting them.
- A menu with seven entries and a button does not fit at 1024 px with a long name: the header shows a shorter name between 1024 and 1279 px.

## Images

All photos are linked from the official site. Two are cropped copies, cut from the museum's posters: `public/images/covor-victoria-berbecar.webp` and `lada-de-zestre-chioar.webp`. `public/emblema.svg` redraws the museum's emblem without its ring of text; `cusatura.svg` and `floare.svg` are parts of it.
