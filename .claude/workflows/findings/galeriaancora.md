# galeriaancora

Sursa: https://galeriaancora.ro/ (pagini din 24 iulie 2017). Citit la 23 decembrie 2026.
`robots.txt`: nicio restricție. Nu există pagină de termeni și nici mențiune de drepturi de autor.

## Meniul original și unde a ajuns fiecare element

- Acasă → `/`
- Despre noi → `/despre-noi`
- Vitraliu (grup; pagina proprie „Toate lucrările”, `/vitraliu`)
  - Religios → `/vitraliu#nou-religios`
  - Decorativ → `/vitraliu#nou-decorativ`
  - Restaurare/conservare: Religios → `/vitraliu#restaurare-religios`, Decorativ → `/vitraliu#restaurare-decorativ`
- Tehnici → `/tehnici`
- Echipa → `/echipa`
- Contact → `/contact`; formularul e legătură spre pagina de contact oficială

Titlul „Nou” din meniu vine din pagina „Vitraliu” a site-ului oficial, care are aceleași patru grupe.

## Surse care nu se potrivesc între ele

- E-mail: pagina „Tehnici” arată contact@galeriaancora.ro, toate celelalte galeriaancora2010@gmail.com. Folosită: a doua; diferența e scrisă la `/contact`.
- „5 ani” din „Despre noi” nu are dată. Citat ca atare, fără an de înființare calculat.

## De completat de firmă

Programul și vizitele, cum se face o comandă, termenele, denumirea completă și codul fiscal, adresa de e-mail folosită azi, lucrări mai noi de 2010.

## Pentru următorul site

- Vitraliile nu se decupează: `Gallery.tsx` așază fotografiile pe rânduri de aceeași înălțime, după raportul lor (`--r`), cel mult cu 15% peste mărimea celei mai mici din rând. Bun pentru orice lucrări cu forme diferite.
- Fotografiile au fundal negru, așa că stau pe un „perete” aproape negru și marginea lor dispare. Restul paginii rămâne alb.
- Prima pagină: trei ferestre ale aceleiași biserici. Pe telefon, cea din mijloc rămâne întreagă.
- Sfinții sunt numiți doar după inscripția de pe vitraliu; fără inscripție, legenda spune ce se vede. Măriți fotografia de 10 ori înainte de a scrie că nu are inscripție: la Ghighiu numele (Nicolae, Mina) se citesc doar așa.
- La 320 px, „restaurare/conservare” nu se rupe singur și lățește pagina: `joined()` permite ruperea după bară.
- Fotografiile din atelier au fost publicate ca fundal întunecat; `dim` le luminează din CSS, fără copie în git.
- Sigla e un PNG gri, transparent: canalul alfa mărit de 16 ori, `-auto-level`, prag și `potrace`. În bară stă doar ancora din mijloc, cu numele scris alături; în subsol, sigla întreagă.
