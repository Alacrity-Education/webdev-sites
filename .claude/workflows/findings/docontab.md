# docontab

Accounting firm in Brașov. Official site: https://docontab.ro/, read on 23 December 2026.
Five pages, plain CSS and typed JSON. The code base comes from `site/elitcontab`; the blocks, drawing and style are new.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order.

| Original | Here |
| --- | --- |
| Logo (home page) | Acasă `/` |
| DESPRE NOI | `/despre-noi` |
| SERVICII OFERITE | `/servicii-oferite` |
| PARTENERII NOSTRI | `/partenerii-nostri` |
| CONTACT & TARIFE | `/contact-si-tarife` (header button) |

## Choices

- First screen: our own drawing of a maze, after the firm's line "labirintul taxelor" and the maze in its banner. Turned 45 degrees, its left corner is the chevron and dot of the logo. It is a real maze and the route is its real solution. The home page's first question became the title.
- The first screen is a drawing, so no photo is used. The CECCAR emblem and the Saga logo are linked at natural size.
- The logo is redrawn as shapes, with the name as text.
- This site says "tu" everywhere.
- Texts and client quotes are written with diacritics; their words are unchanged. Names of people are as published.
- The partners page gives the year in its headings.
- No team is named.
- Only the general phone number and e-mail are shown. The mobile numbers listed beside staff names are left out.
- CECCAR membership: the page says when the firm joined, April 2004, not that it is a member now.
- The firm says "revizie și expertiză contabilă". It does not say "audit", so neither do we.
- The address opens a map search, not a confirmed point.

## Questions for the firm

- Opening hours?
- Current team, photographs of the team and office?
- Current services, clients, suppliers and CECCAR membership?
- Prices? The page says how they are set.

## For the next site

- A logo in a flex header shrinks before anything overflows, so no test reports it. Give it `flex: none` and look at the header at exactly the menu breakpoint.
- Screenshots taken in the first three seconds show the first-screen drawing unfinished, because the route draws itself.
