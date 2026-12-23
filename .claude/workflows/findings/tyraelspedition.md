# tyraelspedition

Source: https://tyrael-spedition.ro/. Romanian only.

## Menu

| Original item | Here |
| --- | --- |
| Despre noi (footer: Compania) | `/`, labelled "Despre noi" |
| Servicii | `/servicii` |
| Contact | `/contact` |

The original menu has no groups, so there are no dropdowns. The dated notices of the home page:
the one about national and international transport became the services heading; the one about weekend
opening (1 April 2015) stands on Contact with its date and a request to phone first.

## Sources

- Phones, e-mail: `contact.php`, `servicii.php`. Fiscal code, trade register number: `contact.php`.
- Kinds of transport, coverage, the text about the company: home page. Slogan ("transport la timp!"): page title.

## Open placeholders and questions for the owner

- What is the address of the office or base?
- What are the current opening hours, also at weekends?
- Which vehicles and trailers do you use, and with what capacity?
- Which countries do you serve regularly?
- Do you have photos of your own vehicles, and a vector logo?
- What details should a client send to get an offer?

## Decisions

- No photos: all pictures are our own drawings (`src/components/Loads.tsx`). Own vehicle photos can replace them.
- The logo is reset as paths from Liberation Sans Bold Italic, with the grey lettering, the step between the two lines and the orange bar of the original.
- First screen: white, with the load at the left on one dark line and the four kinds of transport as a list at the right. The loads are orange, like the bar of the logo. Once a visitor chooses one, it also sets the subject of the offer e-mail; before that the subject is general.
- Offers go through phone and `mailto:` with a short prefilled list (what, from where, to where, when). No form.

## For the next site

- Port numbers such as 4871 may already be used by another build. Check with `ss -ltn` and look at the page title.
- White on `#e56506` is about 3.3:1: large titles only. Small text on it is dark.
- With `align-items: stretch` in the header row, set `.sm { align-self: center }` below the menu breakpoint, or the menu button sticks to the top.
