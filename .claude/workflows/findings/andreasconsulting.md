# andreasconsulting

Prototype for ANDREAS CONSULTING SRL, accounting services, Târnăveni, Mureș county.
Source: https://andreasconsulting.ro/ (read 23 December 2026). Language: Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | Acasă, `/` |
| Service | Servicii, `/servicii` |
| Compania | the "Compania" section of the front page, `/#compania` |
| Contact | Contact, `/contact` |

The original menu has no groups, so this one has none. Same order.

## Sources

- Address: `index.php?id=contact`.
- Activity: heading of the front page. The question under our front page title is also from there.
- Company name: from the project brief; it matches the domain.
- Greens and slate: the colours of the original website.

## Decisions

- Three pages, with only what is published. No photo and no map drawing.
- The abacus on the front page, the small mark beside the name and the share image are our own drawings. The "Compania" section says that the mark is provisional.
- Code structure from `site/docontab`, with its lists, quotes and timeline removed.

## Open placeholders (questions for the owner)

- Which phone number and e-mail address should clients use?
- What are the opening hours? Is the address the current one, and is it open to clients?
- Which services are offered, and for what kind of firms?
- How does a client ask for an offer? Are there fees to publish?
- What should "Compania" say: a short presentation, founding year, team?
- Which CUI and trade register number should be shown?
- Is there a logo, and are there photos of the office or team?

Fill in `content/globals/firm.json`: `phones`, `email`, `hours`, `taxId` and `register` replace their placeholders on every page.

## For the next site

- `serve.mjs` stops if its port is taken, and the screenshots then show another site. Ask the system for a free port and check the title before taking any picture.
- `site-menu.css` has two breakpoint rules (`min-width` and `max-width`). Change both.
- `.placeholder` is a block with `width: fit-content`: as `inline-block` its label lines up with the last line, not the first.
