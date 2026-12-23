# tresorexchange

Currency exchange and pawn shop in Arad. Official site: https://www.tresor-exchange.ro/, read on 23 December 2026.
Six pages, Romanian only, plain CSS and typed JSON. Code base from `site/docontab`; blocks, drawing and style are new.

## Original menu and where each item went

The home page has two panels, Exchange and Amanet. Each opens a section with its own flat bar. The two bars are one flat menu here.

| Original | Here |
| --- | --- |
| Home: panel EXCHANGE, VEZI TOATE VALUTELE | Front page, left panel; `/curs-valutar` |
| Home: panel AMANET | Front page, right panel; `/amanet` |
| Exchange: ACASA | `/` |
| Exchange: CURS VALUTAR, with the calendar of past rates | `/curs-valutar`, with a link to the rate page for today and the history |
| Exchange: DESPRE NOI; Amanet: DESPRE NOI | `/despre-noi`, one section each |
| Exchange: CONTACT; Amanet: CONTACT | `/contact` (header button); the form is linked |
| Amanet: ACASA | `/amanet` |
| Amanet: SERVICII | `/servicii` |
| TRESOR - SHOP | External link in the menu and the footer |
| Politica cookies, Politica de confidențialitate | External links in the footer |
| Icons in the top bar | Facebook: footer and contact page. The other icons are not carried over |

## Sources

- Counters, hours, phones, gold prices: front page. `content/globals/counters.json`, `prices.json`.
- Exchange rates and their conditions: `/exchange/curs-valutar/`, list of 22 December 2026.
- Pawn conditions: `/amanet/` and `/amanet/despre-noi/`. What the firm buys: `/amanet/servicii/`.
- Founding year, four counters, negotiable rate: `/exchange/despre-noi/`.

## Choices

- First screen: our own drawing, the euro sign of the logo as an open gold ring with a stone.
- Red panel for exchange and black and gold panel for pawn, as visitors know them.
- Every price list carries its date in the heading, with the phone number for today's price. To update: `content/globals/prices.json`.
- No "open now" mark: the hours are to be confirmed.
- Rates are written with a decimal comma: "5.295 lei" would read as thousands in Romanian.
- 0728 172 555 is in the header because it is listed at all four counters.
- The logo is traced from the published one (`public/logo.svg`).
- The share picture is `public/share.png`; its text repeats the first screen of the front page.
- No photographs are used and no employees are named.
- The counter near farmacia Sinapis opens a map search; the other three use the firm's own map links.

## Questions for the firm

- Which opening hours apply at each counter, and on public holidays?
- Which phone number belongs to which counter?
- Does the price per gram of gold apply to a loan, to a purchase, or to both?
- Which gold carats are accepted for pawn, and which are bought?
- What are the commission and the loan period?
- Which currencies are traded today?
- At which counters are electronics, appliances and cars accepted?
- Full company name, CUI and exchange authorisation?
- Photographs of the counters and of the jewellery?

## For the next site

- Tracing a two-colour logo: subtract channels to separate the colours (green minus blue isolates gold from red), enlarge ten times, then `potrace`.
