# gastrotur

Redesign proposal for GASTRO TUR SRL (Gastrotur), Arad: restaurant, catering, events and guest house, https://gastrotur.ro/.
Romanian only, as on the original. Six pages. The code started from `pensiuneasiva`; the blocks, colours and layout are its own.

## What was read, 22 December 2026

- gastrotur.ro has no `robots.txt` and no terms page; its footer has a plain copyright line. All six pages were read.
- Dates of the pages: first page December 2020, Kaviar, Catering Expres and Contact October 2009, Zori de Zi January 2010. Every page here says so and asks visitors to phone first.
- hotel-crisana.ro has terms that allow links but no copies. It is only linked: no text, price, photo or phone number was taken from it. The terms ask commercial sites to open such links in a new window, so every external link here does.
- hotelparcmoneasa.ro gives Hospitality Moneasa SRL as its contact company in the cookie policy. The hotel is linked, with that note, and is not presented as a Gastrotur unit.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order.

| Original | Here |
| --- | --- |
| Home | logo, `/`, and "Acasă" in the footer |
| Kaviar | `/kaviar` |
| Restaurant Laser | "Laser și evenimente", `/evenimente#laser`: there is no page about it to link to |
| Catering Expres | `/catering-expres` |
| Hotel Parc | external link to hotelparcmoneasa.ro, explained in `/#hoteluri` |
| Crisana | external link to hotel-crisana.ro, explained in `/#hoteluri` |
| Zori de Zi | `/zori-de-zi` |
| Contact (text link) | `/contact`, the one highlighted button |

## Open placeholders (dashed boxes on the pages)

1. Which units are open today, with address and phone: Orizont, Club Frontiera, the pastry shop, the pizzeria, the fast-food.
2. Laser International hall: address, seats, phone, photos, whether it is still let.
3. Kaviar: opening hours, menu with prices, photos of the rooms.
4. Catering: menus, prices, delivery area and hours, minimum order, notice needed.
5. Zori de Zi: room rates, check-in times, parking, map point, photos of the rooms.
6. Logo (the name is set in type for now), office hours, larger photos.

## Choices to know

- Address of the office: B-dul Revoluției 26-38 on the first page and on Catering Expres, 26-28 on Contact. The first page is newer and is used.
- Kaviar: its own page gives Ștrandul Neptun; the Contact page gives another address. The first is used, with a note. Ask the firm.
- Zori de Zi: its own page and the Contact page give different phones. The number from its own page is used, with a note, because the other one is listed under a person's name.
- "Peste 100 camere" and "opt săli de conferințe" are left out: the total seems to include hotels that have their own websites.
- "Prima firmă din Arad" for catering is left out, as a comparison with others.
- Names, personal mobiles and personal addresses on the Contact page are left out. Only the general numbers and mailboxes of each unit are shown.
- The company name has two spellings on the site, Gastrotur and Gastro Tur. The contact box has "SC Gastro Tur SRL", used here for the address.

## For the next site

- The three published photos are 528 px wide and have a title in the picture. The first screen shows three crops side by side, at about their own size, on a flat colour band: no small photo has to be stretched. Inner pages link the originals.
- `guests` lists places by the number of guests: useful for any firm with several halls.
- `units` in `content/globals/site.json` holds each place's phone, e-mail, address and date once. The unit pages, Contact and the footer read it from there.
- Phone numbers and figures in `content/` use a no-break space (U+00A0). A search with a plain space does not find them.
