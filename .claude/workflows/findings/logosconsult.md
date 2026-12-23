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
- Romanian texts are quoted from the official pages; the English text is lightly edited.
- The phone number and the two e-mail addresses come from the announcements of the practice.
- Two offices (Floreasca, Medelnicerului) come from a printed programme. Every place that shows an address asks visitors to phone first.
- `note` in `header.json` sets the note beside the phone number in the footer and the menu.
- First screen: bright, with the drawing as a strip under the text, unlike `medelite` and `messystech` (dark panel, drawing on the right).
- The camp of 8-12 August is dated 2011, from its deposit date.
- Only the contacts of the practice are shown.
- Many announcements are events of ISTT, a separate non-profit. Each row says who organised it.
- For the Congress of Psychotraumatology the site says that the practice links to it, names ISTT for the CiNPT conferences, and links only
  to https://www.istt.ro/cinpt.

## Questions for the practice

- Where is the office now, what are the opening hours, how does one get there, and what are the legal data of the firm?
- What are the fees and the length of a session, how does one book, which groups are open, and are sessions held in English?
- Can the practice send portraits and give the team, the licences, and the studies and work of Lavinia Sârbu?
- Congress: what is the address of its website, the role of Logos Consult, the link with CiNPT and the next edition? Which events are in the calendar?
- Can the practice send its logo, colours and photos?

## For the next site

- With `/images/` excluded by robots.txt, linked photos would make our own test tools fetch excluded addresses. A drawing avoids it.
- A calendar without a year: check the weekdays against more than one year before dating it.
- The name and the menu button were 10 px wider than a 320 px screen, on every page. Compare `scrollWidth` with `clientWidth`
  at 320 px; `menu-test.mjs` passed.
- On a one-page language version, give the first menu item the page itself (`/en`), not a `#section`; otherwise every item is
  marked as current.
- `.ext::after { content: "↗" / " (pe alt site)" }` with a `:lang(en)` variant gives screen readers the note in the right language.
- Two root layouts and `global-not-found.tsx` (with `experimental.globalNotFound` in `next.config.js`) give a right 404 page.
