# fundatiaanaaslan

Redesign of https://fundatiaanaaslan.ro (Romanian only). Sources read on 22 December 2026.

## Original menu and where it went

The original is a flat bar without groups, so the menu here is flat too, with the same labels and order.

| Original | Here |
| --- | --- |
| Acasă | `/`; its statute text is on `/statut` |
| Anunțuri | `/anunturi`, all announcements by year; documents open on the official site |
| Articole | `/articole`, 2022–2026; the older ones through the link to the official list |
| Galerie | `/galerie`; albums open on the official site |
| Conducere | `/conducere` |
| Contact | `/contact` |
| Gala mini-site: Poster, Invitație, Premii, Câștigători, Program | `/anunturi/gala`, as sections of one page |
| Congress 2026 page | `/anunturi/congres` |
| Home pop-up for the 3,5% form | highlighted button in the header, and a section on `/` and `/contact` |

`/ana-aslan` is new. It uses only the 2015 anniversary speech, the 2022 invitations, the 2024 announcement and the home page.

## Open placeholders

- A landline and opening hours. The published phone is a mobile number, so it is left out; `/contact` links to the official contact page instead.
- Winners of the 2025 and 2026 galas.
- Visiting hours and a contact for the memorial house in Brăila.
- How to become a member, dues, annual and financial reports.
- Diacritics in the council's names: they are shown as published.

## Where the sources differ

- Seat: "strada Mănăstirea Căldărușani nr. 9" in the statute, "Strada Căldărușani nr. 9" on the contact page. The contact page is used.
- Council: the statute has 6 specialist secretaries, the council page lists 4. Both are shown where they belong.
- Founding: 1990 in the logo and by the 2015 speech. The speech also says "a year after" Ana Aslan's death, while a press text on the foundation's articles page dates it to 20 May 1988. `/ana-aslan` gives both 20 May 1988 and 1990.
- Director for 36 years (home page) or 1958–1988 (a press text). The home page is used.
- Congress theme 2026: the printed invitation adds "Românească" after "Gerontologia". The web page and the poster are used.
- The 2026 congress poster shows a blue version of the logo; the website and the gala poster use the green tree, which is used here.
- Birth (1 January 1897), death (20 May 1988), the 1974 academy entry and the opening of the memorial house (24 September 2022) come from press texts on the foundation's articles page. 1957 is worked out from the anniversary marked in 2022; `/ana-aslan` says so.
- Congress 2025: the announcements list gives 29–31 October, the congress page adds an online day on 1 November. The congress page is used.

## Photos

All linked from the official site, none copied. `public/copac.svg` is the tree from the logo, traced. The gala album
has photos of young performers and helpers; none of them is used here. The photos carry an emblem in the lower right
corner: first-screen photos are drawn 25% taller than their frame so it is not cut in half.

## For the next site

- `menu-test.mjs` reports "no dropdowns found" on a flat menu. That is expected; check the phone list by hand.
- Page slugs may contain `/` (`anunturi/gala`) with one `[...slug]` route; the parent then stays marked in the menu.
- Atkinson Hyperlegible has a slashed zero, which looks wrong in large years.
- Check the page title when you pick a port: another site answered on the first one tried.

## Fixed after the independent check, 22 December 2026

- `/contact` gives the street name from the statute too. The 36 years as director are attributed to the statute, with 1958–1988 from the press texts on `/ana-aslan`.
- The press text that would date the foundation to 1988 was not found on the articles page. 1990 is attributed to the speech of 4 March 2015.
