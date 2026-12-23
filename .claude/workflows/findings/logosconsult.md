# logosconsult: Logos Consult, psychology practice in Bucharest

Source: https://logos-consult.ro/, read on 22 December 2026. Six pages: `/`, `/despre-noi`, `/echipa`,
`/noutati`, `/contact`, `/en`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Language choice (ro, en) on the first page | Link at the end of the menu: English, Română |
| home | Acasă |
| despre noi | Despre noi > Cabinetul Logos (`/despre-noi`) |
| Echipa logos, under despre noi, with Diana Vasile, Carmen Ragea, Lavinia Sârbu | Despre noi > Echipa Logos and the three names (`/echipa`, one section each) |
| noutati | `/noutati`: programme, congress, dated archive with a link to each announcement |
| blogos | External link to the official page. robots.txt excludes it, so it was not read |
| contact, with form, map, team link and congress link | `/contact`; the form is a link to the official page; the congress is a section of `/noutati` |
| en: about us, Logos Team, contact | `/en`, three sections |
| en: news, blogos | External links. robots.txt excludes both, so they were not read |

## Sources and choices

- robots.txt excludes `/images/` and `/templates/`. No photo, logo, map picture, stylesheet or programme PDF was opened, and
  none is linked. The name is set in type; the window mark, the colours and the drawing are ours and provisional.
- The drawing follows the motto on Carmen Ragea's page: the sun agrees to pass through small windows too.
- Romanian texts are quoted from the official pages, with diacritics added; the English text is lightly edited.
- Phone 021 231 19 78: announcements of 2011, 2012 and 2013. office@ and the gmail address: the September 2012 announcement.
- Two offices (Floreasca, Medelnicerului) come from a programme printed without a year. Its weekdays fit 2014 and also 2025,
  so the site says "fără an". Every place that shows an address asks visitors to phone first.
- The footer and the call button in the menu carry the age of the data ("număr publicat în 2013", `note` in `header.json`).
- First screen: bright, with the drawing as a strip under the text, unlike `medelite` and `messystech` (dark panel, drawing on the right).
- The camp of 8-12 August is dated 2011 because its deposit was due on 30 May 2011.
- Personal mobile numbers, personal e-mail addresses, bank details and old fees of the announcements were left out.
- Many announcements are events of ISTT, a separate non-profit. Each row says who organised it.
- The practice links to the Congress of Psychotraumatology but does not state its own role. The site says that, names ISTT for
  the CiNPT conferences, and links only to https://www.istt.ro/cinpt.

## Open placeholders

- Current office, opening hours, how to get there, legal data of the firm.
- Fees, length of a session, how to book, groups open now, whether sessions are held in English.
- Portraits, current team, licences; studies and work of Lavinia Sârbu.
- Congress: current address of its website, role of Logos Consult, link with CiNPT, next edition. Current calendar of events.
- Logo, colours and photos.

## For the next site

- With `/images/` excluded by robots.txt, linked photos would make our own test tools fetch excluded addresses. A drawing avoids it.
- A calendar without a year: check the weekdays against more than one year before dating it.
- The name and the menu button were 10 px wider than a 320 px screen, on every page. Compare `scrollWidth` with `clientWidth`
  at 320 px; `menu-test.mjs` passed.
- On a one-page language version, give the first menu item the page itself (`/en`), not a `#section`; otherwise every item is
  marked as current.
- `.ext::after { content: "↗" / " (pe alt site)" }` with a `:lang(en)` variant gives screen readers the note in the right language.
- Two root layouts and `global-not-found.tsx` (with `experimental.globalNotFound` in `next.config.js`) give a right 404 page.
