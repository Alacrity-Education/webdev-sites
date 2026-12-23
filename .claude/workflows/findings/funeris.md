# Funeris (site/funeris)

Funeral monuments in granite and marble, Brașov. Official site: https://funeris.ro/ (Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre Noi | `/despre-noi` |
| Produse (one page with two groups) | Dropdown with the same two groups: `/produse/granit`, `/produse/marmura`, and the five kinds of accessories as sections of `/produse/accesorii`. The overview is `/produse` |
| 15 product pages of monuments | `/produse/granit/<name>`, `/produse/marmura/<name>` |
| 16 product pages of accessories, and the two other bronze crucifixes in the category list | `/produse/accesorii`, photos open large |
| Servicii | `/servicii` |
| Oferte & Idei | `/oferte-idei`, a list with the December offer and five articles |
| Contact | `/contact`, the highlighted button |
| Portofoliu (linked from the home page) | `/portofoliu`, in the menu here |
| Contact form | Linked; next to it a prepared e-mail |
| Confidențialitate | Linked in the footer |
| Social pages | Linked in the footer |

## Questions for the company

- What are the opening hours of the showroom?
- What are the fiscal code and the trade register number?
- Can the company send photos of the showroom and of the workshop?
- Which stone is the monument in Vlădeni?
- Which conditions apply to contracts signed from January 2027 on?

## Choices

- The home page is the catalogue: 15 finished monuments with a filter by the colour of the stone. Colours come from the company's descriptions. The monument in Vlădeni appears only under "Toate", without a stone colour.
- Models are in `content/models/<name>.json`: photos, text, place, the photo on the card and the part of it to keep when cropped.
- The offer for contracts signed in December 2026 disappears on 1 January 2027, Romanian time, from the home page and the list; its own page then says that it has ended. A small script in `src/app/layout.tsx` sets `data-offer` before the first paint, and `globals.css` does the rest, so nothing jumps.
- The winter article mentions no discounts or gifts, only that conditions can be discussed.
- The number of lanterns produced up to 2018 is left out.
- Names, dates and portraits on stones are private. They are blurred in our own reduced copies (`public/images/`), and the pages say so. Linked photos show only plain stones, samples and accessories. File names, captions and alternative texts name no one.
- The two certificates are trademark registrations, shown with their date and apart from the guarantee.

## For the next site

- The first screen puts the photo beside the text.
- To blur part of a photo for good: shrink a copy to 5%, enlarge it again, and lay it over the original through a soft mask. Look at every copy at full size, neighbouring stones and reflections included.
- 4:3 cards suit monuments, but letters need 5:3 and statues 4:5 with the top kept.
- Commissioner has a flare axis (`axes: ['FLAR']`) and correct ș and ț.
- Pictures that a helper has already downloaded can be put into the photo cache of the test tools, so they are not requested again.
