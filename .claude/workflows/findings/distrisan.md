# distrisan

Redesign of https://distrisan.ro/ (DISTRISAN SRL, Brăila: electricity distribution, PRAM laboratory, electrical, automation and plumbing installations).
Read on 23 December 2026. `/robots.txt` gives 404; there is no terms page; the footer has only "Distrisan © 2013. Toate drepturile rezervate."
Structure (small static app, plain CSS) taken from `site/gialextronic`; text, colours, photos, first screen and home page order are this site's own.

## Original menu and where each item went

Groups, order and labels kept; diacritics added.

| Original | Here |
| --- | --- |
| Despre noi > Companie (`despre-noi.html`) | `/despre-noi` |
| Despre noi > Noutăți (`noutati.html`) | external link to the official page. Its only item is a press agency article of 24 January 2013, not copied |
| Despre noi > Portofoliu (`portofoliu.html`) | `/portofoliu`, all 23 works, grouped by client |
| Activități principale (`activitati-principale.html`) | `/activitati-principale`, first in its own dropdown as "Toate activitățile" |
| the five activities | pages with the same names as the original files |
| Licențe și autorizații (`licente-si-autorizatii.html`) | `/licente-si-autorizatii` |
| Carieră (`cariera.html`) | `/cariera` |
| Întrebări frecvente (`intrebari-frecvente.html`) | `/intrebari-frecvente` |
| Contact (`contact.html`) | `/contact` |

## Choices

- The attestations and certificates are shown with their number and dates (valid until 2013 and 2014). The home page does not mention them. The activity pages link to them.
- Attestation 5944 is published as two scans of the same document; one is shown.
- The scans also show a registered office and a representative's name. Neither is written in the page text; the working address is the one on the contact page.
- The excise question keeps its definition but not the 2012 rates and exchange rate.
- The general introduction to electricity on the distribution page is left out.
- PRAM: the standard and the twice-a-year interval are the firm's own words, with a request to ask what applies now.
- "Peste două decenii" is about the specialists' experience, not the age of the company (founded in 2005), and stands only on the electrical page.
- CAEN 4291 is labelled as the company labels it.
- Works have no years. Client names are written as published, without judging which are current.
- Not used: the banners with coloured pipes, with wind turbines, with a person in a printed T-shirt, the keypad and the circuit board. The others are linked, without captions, because the source does not say where they were taken.
- The contact form is replaced by phone and e-mail links.

## Open placeholders

- distribution licence, ANRE attestations and management certificates in force
- phone number for power faults
- opening hours and map position
- photos and years of the works
- company news

## Share picture

`public/og.jpg` (1200 x 630) is a capture of the first screen, named in `src/utilities/siteMetadata.ts` for every page.

## For the next site

- Banners 1214 px wide look sharp if the content width is the same 1214 px. A flat colour band behind the title, with the photo standing half on it, makes a first screen without stretching them.
- A small logo with letters over a shape: draw the shape and the largest letter by hand, and trace only the rest with `potrace`, from the coverage (255 - grey) instead of a threshold on the colour. Otherwise the edges of the black shape are traced as grey lines.
