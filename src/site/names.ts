import type { PageKey, Text } from './routes'

/** Labels of the pages, used by the menu, the headings and the titles. They follow the official menu. */
export const NAMES: Record<PageKey, Text> = {
  home: { ro: 'Prima pagină', hu: 'Kezdőlap' },
  service: { ro: 'Service partener ACC', hu: 'ACC partner szerviz' },
  mechanics: { ro: 'Mecanică auto', hu: 'Autómechanika' },
  electrics: { ro: 'Electrică-electronică', hu: 'Autóvillamosság' },
  body: { ro: 'Tinichigerie, vopsitorie', hu: 'Bádogolás, festés' },
  itp: { ro: 'ITP', hu: 'Műszaki vizsga' },
  tyres: { ro: 'Service roți/anvelope', hu: 'Gumiszerviz' },
  parts: { ro: 'Piese de schimb', hu: 'Alkatrészek' },
  accessories: { ro: 'Accesorii', hu: 'Tartozékok' },
  offroad: { ro: 'ATV/MOTO', hu: 'ATV/MOTO' },
  atv: { ro: 'ATV', hu: 'ATV' },
  utv: { ro: 'UTV', hu: 'UTV' },
  moto: { ro: 'MOTO', hu: 'MOTO' },
  xtv: { ro: 'XTV', hu: 'XTV' },
  gear: { ro: 'Accesorii ATV', hu: 'ATV-tartozékok' },
  credit: { ro: 'Plata în rate', hu: 'Részletfizetés' },
  contact: { ro: 'Contact', hu: 'Kapcsolat' },
}

export const DESC: Record<PageKey, Text> = {
  home: { ro: 'Service auto, ITP, piese, accesorii și ATV-uri la Miercurea-Ciuc. Telefoane, program și adrese.', hu: 'Autószerviz, műszaki vizsga, alkatrészek, tartozékok és ATV-k Csíkszeredában. Telefonszámok, nyitvatartás és címek.' },
  service: { ro: 'Service auto înființat în 1991, partener Auto Check Center, pe str. Harghita nr. 77, Miercurea-Ciuc.', hu: '1991-ben alapított független szerviz, Auto Check Center partner, Csíkszereda, Hargita utca 77.' },
  mechanics: { ro: 'Distribuție, frâne, suspensie, transmisie manuală, revizii periodice.', hu: 'Vezérlés, fékek, futóművek, mechanikus sebességváltók, időszakos szervizelés.' },
  electrics: { ro: 'Electromotoare, alternatoare, diagnoză computerizată, faruri, aer condiționat, alarme.', hu: 'Önindítók, generátorok, hibakód-olvasás, fényszórók, klíma, riasztók.' },
  body: { ro: 'Reparații de caroserie și vopsire auto cu sisteme de vopsele Standox.', hu: 'Karosszériajavítás és fényezés Standox anyagokkal.' },
  itp: { ro: 'ITP cu programare la telefon pentru autoturisme, tractoare și remorci fără sistem de frânare.', hu: 'Műszaki vizsga telefonos előjegyzéssel személyautóknak, traktoroknak és fékrendszer nélküli utánfutóknak.' },
  tyres: { ro: 'Service pentru roți și anvelope, reglarea direcției, adâncimea recomandată a profilului.', hu: 'Gumiszerviz, futómű-beállítás, ajánlott profilmélység.' },
  parts: { ro: 'Piese din import, piese Dacia, uleiuri Kross și baterii Rombat, la magazinul de pe str. Kossuth Lajos nr. 30.', hu: 'Import alkatrészek, Dacia alkatrészek, Kross olajak és Rombat akkumulátorok a Kossuth Lajos utca 30. szám alatti üzletben.' },
  accessories: { ro: 'Accesorii și tuning auto: categoriile din magazin, cu trimitere la produse.', hu: 'Autós kiegészítők és tuning: az üzlet kategóriái, a termékekre mutató linkekkel.' },
  offroad: { ro: 'ATV, UTV, XTV și motociclete: Segway, Linhai, TGB, Polaris, Argo, Indian și Royal Enfield.', hu: 'ATV, UTV, XTV és motorkerékpár: Segway, Linhai, TGB, Polaris, Argo, Indian és Royal Enfield.' },
  atv: { ro: 'ATV-uri Segway, Linhai, TGB și Polaris, cu date tehnice și prețuri publicate.', hu: 'Segway, Linhai, TGB és Polaris ATV-k műszaki adatokkal és a közzétett árakkal.' },
  utv: { ro: 'UTV-uri Linhai și Polaris, cu date tehnice și prețuri publicate.', hu: 'Linhai és Polaris UTV-k műszaki adatokkal és a közzétett árakkal.' },
  moto: { ro: 'Motociclete Indian și Royal Enfield, cu date tehnice și prețuri publicate.', hu: 'Indian és Royal Enfield motorkerékpárok műszaki adatokkal és a közzétett árakkal.' },
  xtv: { ro: 'Vehicule amfibii Argo 8x8, cu date tehnice și prețuri publicate.', hu: 'Argo 8x8 kétéltű járművek műszaki adatokkal és a közzétett árakkal.' },
  gear: { ro: 'Anvelope, căști, cutii, trolii, protecții, jante și filtre pentru ATV.', hu: 'Gumik, bukósisakok, csomagtartók, csörlők, védők, felnik és szűrők ATV-hez.' },
  credit: { ro: 'Ce publică Autosport despre cumpărarea în rate a ATV-urilor și UTV-urilor.', hu: 'Amit az Autosport az ATV-k és UTV-k részletfizetéséről közzétesz.' },
  contact: { ro: 'Telefoanele service-ului, stației ITP și magazinului Autosport din Miercurea-Ciuc.', hu: 'A csíkszeredai Autosport szerviz, vizsgaállomás és üzlet telefonszámai.' },
}
