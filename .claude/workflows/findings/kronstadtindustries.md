# kronstadtindustries

Source: https://www.kronstadtindustries.ro/ (English, one page with sections).
Everything here comes from that page, the size table included.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Quick-Bind | `/quick-bind` |
| How it works | `/how-it-works`; its size table is at `/quick-bind#sizes` |
| About us | `/about-us` |
| Contact | `/contact` |
| ORDER NOW (red button) | `/contact#order`, the red button: a prepared e-mail and the phone |

The original has no groups, so the menu has no dropdowns.

## Open placeholders

- Standard, number and validity of the ISO certificate (`/about-us`).
- Opening hours, registration number (CUI) and trade register number (`/contact`).

## Questions for the company

- What are the packing quantities of type 8 / 10 per pallet and of type 8 / 11 per carton?
- Is Ø in the size table the diameter of the clamp's own wire, and are the disperser and reinforcer dimensions in millimetres?
- Is there a minimum order, a usual delivery time or a catalogue to download?
- Are there photos of the workshop, the carton strips or the clamp in use?

## Choices to confirm with the company

- Only the renders and the fitting drawing are used, linked from the company's website.
- The large wire on the front page is traced from the company's render of the clamp (`src/components/Clip.tsx`).
- `public/logo.svg` is the published logo with lettering that takes the text colour, for white and black backgrounds.
- The typeface is Prompt, as on the company's website. Decimal points and thousands commas follow English use.

## For the next site

- A product with a simple outline can be the first screen by itself: one SVG path with a thick stroke, title above, text below.
- Two lists above a size table that filter it by range need about 20 lines and no library (`src/blocks/Sizes.tsx`).
- For a firm without an online form, a `mailto:` link with the subject and the lines to fill in replaces the form.
- `<use href="/logo.svg#logo">` takes `currentColor`, so one logo file serves light and dark backgrounds.
