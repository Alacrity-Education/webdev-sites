# daghemana

Source: https://daghemana.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404) and no terms page.
Built from scratch with a few pages and plain CSS, on the file layout of `obada`.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home and Pagina gazdă (same page) | Acasă, `/` |
| Despre noi | `/despre-noi` |
| Autogara | `/autogara`, with the timetable; the timetable is also on the home page |
| Parc auto | `/parc-auto`, with the photo gallery and the request for an offer |
| Contact | `/contact` |

The original menu is flat, so this one is too. The footer repeats it. Web directory badges are not carried over.

## Facts

- `content/company.ts` holds the address, phones, capacities and the timetable; both pages that show the timetable use it.
- "Dus" and "Întors" are the printed column names. Question: from which end does each column leave?
- The first of the three phone numbers is the main button. Question: what is each number for?

## Open placeholders

Date of the timetable, days of operation, stops, fares, opening hours of the station, services of other operators, hire rates, equipment of each vehicle,
number of vehicles today, what each phone number is for.

## Left out on purpose

- The plan to buy more vehicles. Question: how many vehicles are there today?
- Freight. Question: does the company carry freight now?
- Two photos with a person at the wheel, one with a private car beside the vehicle, and near duplicates.

## Photos

Linked from the official site (80 to 330 KB). Changed copies in `public/images/`: the share image and two interiors cropped at the right edge, so that only the vehicle itself is seen. The favicon is traced from the logo.
Years come from the photo data; the 2021 ones are the date of the published file. The only photo of the station is 256 px wide and is shown at that size.

## For the next site

- Test 360 px too: `menu-test.mjs` passed at 320 and 375, yet the logo, call button and menu button together were 10 px too wide at 360. Let the logo shrink first (`flex: 0 1`, `min-width: 0`).
- Read the date a photo was taken (`identify -format '%[EXIF:DateTimeOriginal]'`): the file date can be a later edit.
- `src/components/Gallery.tsx` is a small photo viewer on the native `<dialog>`: arrow keys, Escape, no library.
- With no form allowed, an e-mail link with a prepared subject and list of questions still helps a customer ask for an offer.

## Photos left out

- Photos in which the name of another company can be read on a vehicle or a wall. Question: can the company send photos of its coaches in its own colours?
