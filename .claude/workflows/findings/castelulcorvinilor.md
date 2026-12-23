# castelulcorvinilor: Muzeul Castelul Corvinilor, Hunedoara

Sursa: https://www.castelulcorvinilor.ro, citită la 22 decembrie 2026. O singură limbă, româna.

## Meniul original și unde a ajuns fiecare pagină

| Original | Aici |
| --- | --- |
| Home | `/` |
| Despre castel (grup) | același grup, aceeași ordine |
| – Localizarea castelului | `/localizarea-castelului` |
| – Scurtă istorie | `/scurta-istorie`, cu o linie a timpului la început |
| – Turul castelului | `/turul-castelului`, fiecare turn, sală și curte are adresa ei (`#sala-cavalerilor`) |
| – Legendele castelului | `/legendele-castelului` |
| – Mențiuni documentare | `/mentiuni-documentare` |
| – Restaurarea castelului | `/restaurarea-castelului` |
| – Impresii istorice | `/impresii-istorice` |
| – Istoria zonei Hunedoara | `/istoria-zonei-hunedoara` |
| – Proprietari | `/proprietari` |
| – Repere arhitectonice | `/repere-arhitectonice` |
| – Curiozități | `/curiozitati` |
| Program și tarife | `/info-vizitatori` |
| Noutăți | `/noutati`, `/festivalul-medieval` |
| Media | `/media` |
| Contact | `/contact` |
| Bilete online | buton în antet, link extern |

Adresele paginilor sunt cele de pe site-ul oficial. Nu au fost preluate: căutarea, coșul, linkul Twitter.

## Întrebări pentru muzeu

- Care sunt tarifele pentru 2027 și programul de după 31 martie 2027?
- Care sunt ora ultimei intrări, durata vizitei, plata la casă, parcarea, transportul public și accesul cu scaun rulant sau cărucior?
- Ce evenimente urmează?
- Sunt disponibile filmele pentru legenda corbului și legenda fântânii?
- Există fotografii mari cu sălile și turnurile?
- Ce adâncime are fântâna: 30 m sau 28 m? Textele au rămas ca în sursă, cu nota „De confirmat”.
- Câte niveluri și ce înălțime are turnul Neboisa? Textele au rămas ca în sursă, cu nota „De confirmat”.
- Care este traducerea inscripției de la fântână?
- Care este adresa pentru vizitatori: Strada Castelului sau strada Constantin Bursan?

## De știut pentru site-ul următor

- Programul, tarifele și zilele speciale stau într-un singur loc: `content/globals/program.json`. După `season.to`, site-ul nu mai spune „Deschis acum”, ci cere un telefon înainte de vizită.
- Sărbătorile legale fără program anunțat (6, 7 și 24 ianuarie) apar cu îndemnul de a suna.
- Fotografiile mari sunt legate de pe site-ul oficial. Copiile din `public/images/` sunt micșorate, convertite sau decupate (rame desenate în jurul fotografiilor mici).
- Sigla a fost vectorizată din cea mai mare versiune publicată (293 px), mărită de 16 ori, cu `potrace`.
- Un film YouTube privat răspunde 403 la `youtube.com/oembed`: așa se verifică înainte de a-l pune în pagină.
- O funcție exportată dintr-un fișier `'use client'` nu poate fi apelată pe server: funcțiile comune stau în `src/site/`.
- Capturile de ecran se pot face fără cereri către site-ul oficial: Playwright `context.route` cu copii locale.
