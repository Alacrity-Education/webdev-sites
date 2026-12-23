# daghemana

Source: https://daghemana.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404), no terms page and no notice of a move;
the footer says only "© Daghemana". The site has five pages and none carries a date.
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
- "Dus" and "Întors" are the printed column names. The page does not say which end each column leaves from, and ours says so.
- The three phone numbers have no published role. The first one listed is the main button.
- Town names in the original page titles are search words, not routes.

## Open placeholders

Date of the timetable, days of operation, stops, fares, opening hours of the station, services of other operators, hire rates, equipment of each vehicle,
number of vehicles today, what each phone number is for.

## Left out on purpose

- The undated plan to buy more vehicles.
- Freight: only the tagline inside the logo mentions it.
- Two photos with a person at the wheel, one with a private car beside the vehicle, and near duplicates.

## Photos

All linked from the official site (80 to 330 KB). The only changed copy is the share image `public/images/og-autocar.jpg`; the favicon is traced from the logo.
Years come from the photo data; the 2021 ones are the date of the published file. The only photo of the station is 256 px wide and is shown at that size.

## For the next site

- Test 360 px too: `menu-test.mjs` passed at 320 and 375, yet the logo, call button and menu button together were 10 px too wide at 360. Let the logo shrink first (`flex: 0 1`, `min-width: 0`).
- Read the date a photo was taken (`identify -format '%[EXIF:DateTimeOriginal]'`): the file date can be a later edit.
- `src/components/Gallery.tsx` is a small photo viewer on the native `<dialog>`: arrow keys, Escape, no library.
- With no form allowed, an e-mail link with a prepared subject and list of questions still helps a customer ask for an offer.

## Photos left out

- Two photos of a coach with the livery of another coach company ("Madrazo"). Ask for photos of coaches in the company's own colours.
