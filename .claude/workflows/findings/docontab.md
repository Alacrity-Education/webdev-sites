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
- The pictures on the official site are at most 185 px wide, so none is used as a photo. The CECCAR emblem and the Saga logo are linked at natural size.
- The logo is redrawn as shapes, with the name as text.
- The official home page says "tu", the inner pages "dvs.". This site says "tu" everywhere.
- Diacritics and typing errors are corrected, in the client quotes too; their words are unchanged. "Rantrop & Straton" is written Rentrop & Straton. Names of people are as published.
- Dates: the inner pages date from September 2009, the home page from November 2011. The partners page gives the year, the other pages ask visitors to phone for current services and prices.
- Violeta Butiseaca is "șef contabil" on the about page and "manager clienți" on the contact page. The contact page is newer, so its title is used.
- Only the general phone number and e-mail are shown. The mobile numbers listed beside staff names are left out.
- CECCAR membership is given from April 2004, as in the firm's own list of events.
- The firm says "revizie și expertiză contabilă". It does not say "audit", so neither do we.
- The address opens a map search, not a confirmed point.

## Open placeholders

- Opening hours
- Current team, photographs of the team and office
- To confirm: current services, clients, suppliers and CECCAR membership
- Prices: the firm publishes only how they are set

## For the next site

- A logo in a flex header shrinks before anything overflows, so no test reports it. Give it `flex: none` and look at the header at exactly the menu breakpoint.
- Screenshots taken in the first three seconds show the first-screen drawing unfinished, because the route draws itself.
