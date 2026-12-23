# germoil

Source: https://germoil.ro/ (read on 23 December 2026). Very small site in Romanian: a contact page, which also
opens first, and one page with all activities, reached from three menu items. No robots.txt, no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Cartele | `/cartele` |
| Baterii şi stocare | `/baterii-si-stocare` |
| Construcţii | `/#constructii`: the original has only the heading, so it is a section and not an empty page |
| Webmail | external link, same place in the menu |
| Contact | `/contact`; phone and e-mail are also in the first screen, in the band and in the footer |
| (text block "Produse petroliere", no menu item) | `/produse-petroliere`, added first in the menu; it is also the subject of the home page |

The menu is flat because the original is flat.

## Content choices

- Only the general phone/fax and the general e-mail are shown.
- Operator and brand names are dated 2007 (footer year), with a request to phone first.
- "Un partener inteligent!" is the firm's own slogan, from its page header.
- Names used: "Germoil Impex" (text) and "Germoil SRL" (footer), both as published.
- No photos: those on the original are general pictures, none shows the firm. The drawings are our own.
- The logo is redrawn as vector shapes from the published one.

## Placeholders

- Address, opening hours, full legal name and registration data.
- Point of sale for fuel, its hours, and whether the firm delivers.
- What construction work the firm does.

## For the next site

- A line from the logo can carry the first screen: here its arc became a fuel hose. Drawn inline with `overflow: visible`, the
  line continues past the picture and reaches the edge at every width. Use a short version where it would cross a title.
- A small logo of straight letters is quicker to redraw by coordinates, with rounded corners made by a script, than to trace.
- `SiteMenu` marks an item that points at a section of the home page as current on the home page when no item
  links to the home page itself. This copy never marks such items.
- A drawing that is wider than its column needs a check at 768 px: the nozzle touched the lead text only between 700 and 1100 px.

## Questions for the company

- Are the lists of cards and batteries current? The only year on the source pages is 2007.
- Is the legal name Germoil Impex SRL or Germoil SRL? Both appear.
- Which card operators are distributed today? The pages name Vodafone, Orange and international cards, dated 2007.
- Which phone numbers should the contact page show, besides the general one?
