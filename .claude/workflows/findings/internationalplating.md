# internationalplating

International Plating, Oradea: galvanic and surface treatments of metal parts. Romanian and English.

## Sources

Read on 23 December 2026: the eight pages of <https://internationalplating.ro/> (`index`, `tratamentegalvanice`, `desprenoi`,
`contact`, and `eng/index`, `eng/galvanictreatments`, `eng/aboutus`, `eng/contact`). `/robots.txt` does not exist there; no terms page is linked.

## Menu

The original menu is flat, so ours is too, in the same order.

| Original | Here |
| --- | --- |
| Home / Home | `/`, `/en` |
| Tratamente galvanice / Galvanic treatments | `/tratamente-galvanice`, `/en/galvanic-treatments` |
| Despre noi / About us | `/despre-noi`, `/en/about-us` |
| Contact / Contact | `/contact`, `/en/contact` |
| English / Rom ver. | Language switch at the end of the menu; it leads to the same page in the other language |

The "Servicii" column of the original home page is the company policy: `/despre-noi#politica`.

## Decisions

- The eight described treatments are the main list, translated into Romanian from the English page. The other five
  (selective gold, white brass, resin impregnation, painting, screen printing) stand under "Alte tratamente", with a request to phone.
- The sector list joins the Romanian and the English lists.
- No certificate is mentioned; a placeholder stands in its place.
- Photos are linked and shown near their own size (258 × 214 and 511 × 323), described by what they show, not by treatment.
- The logo is redrawn as vectors from the published one: the mark and the letters are plain strokes (`public/*.svg`). On phones the name stands on two lines.
- Motif: a schematic section of the part, base metal and layer (`src/components/Coat.tsx`).
- The share picture is ours: the logo and one linked photo on the slate.

## Placeholders

- Opening hours, contact person, tax number, trade register number (`/contact`).
- Largest part size, layer thicknesses, delivery times (`/tratamente-galvanice`).
- Certificates and their dates (`/despre-noi`).

## Questions for the company

1. Which treatments do you carry out now, and which of the five under "Alte tratamente"?
2. Which sectors do you want to name?
3. Gold layers: are they meant for soldering, for welding, or both? The page says "sudabile" / "weldable".
4. Are the address, the phone number and the sales e-mail current?
5. Do you have larger photos of the plant and of parts?
6. What should a customer send with a request for an offer (drawing, material, quantity)?

## Lessons

- Two languages with `Shell.tsx`: one root layout per language, one component for the document, `global-not-found.tsx` for the 404 page.
- Each page file names its counterpart in `other`; the language switch and `hreflang` read it.
- With a logo 280 px wide, four menu items, the language switch, the phone number and a button need the full 1280 px breakpoint.
