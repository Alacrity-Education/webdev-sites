import type { Two } from '../i18n'

/** Facts used on more than one page. */
export const HOURS: Two = {
  ro: 'luni–vineri, 09.00–15.00',
  hu: 'hétfő–péntek, 09.00–15.00',
}
export const HOURS_NOTE: Two = {
  ro: 'Program anunțat la 13 noiembrie 2026, pentru vânzarea abonamentelor. Anunțurile din primăvara lui 2026 indicau 12.00–16.00, așa că sună înainte de drum.',
  hu: 'A 2026. november 13-i, bérletárusításról szóló közlemény szerint. A 2026 tavaszi közlemények 12.00–16.00 órát jelöltek meg, ezért indulás előtt érdemes telefonálni.',
}
export const SHOWS: { title: string; gloss?: string; by: Two; dir: string }[] = [
  {
    title: 'Hagi Tudose',
    by: { ro: 'după Barbu Ștefănescu Delavrancea', hu: 'Barbu Ștefănescu Delavrancea nyomán' },
    dir: 'Andrei Mihalache',
  },
  { title: 'Clean Hands', by: { ro: 'de Vicențiu Grama', hu: 'írta Vicențiu Grama' }, dir: 'Alex Ianăși' },
  {
    title: 'Petru sau Zece fără un sfert',
    by: { ro: 'de Ioana Dajbog', hu: 'írta Ioana Dajbog' },
    dir: 'Tudor Dreve',
  },
]
export const PRICES: { who: Two; price: number }[] = [
  { who: { ro: 'Adulți', hu: 'Felnőttek' }, price: 150 },
  { who: { ro: 'Pensionari și cadre didactice', hu: 'Nyugdíjasok és pedagógusok' }, price: 120 },
  { who: { ro: 'Liceeni', hu: 'Középiskolások' }, price: 90 },
  { who: { ro: 'Elevi de gimnaziu', hu: 'Felső tagozatos diákok' }, price: 75 },
]
/** `id` is the anchor used by the menu; `tone` is one petal of the logo. */
export const CLUBS: { id: Two; name: Two; group?: string; lead?: string; tone: string; seen: Two; fee?: Two }[] = [
  {
    id: { ro: 'muzica-usoara', hu: 'konnyuzene' },
    name: { ro: 'Muzică ușoară', hu: 'Könnyűzene' },
    group: 'Castelanii',
    lead: 'Szűcs József',
    tone: 'yellow',
    seen: {
      ro: 'Formații și soliști vocali. Concertul „Castelanii Timeless” a adus patru generații pe scenă, în decembrie 2025.',
      hu: 'Együttesek és szólóénekesek. A „Castelanii Timeless” koncert 2025 decemberében négy generációt hozott össze a színpadon.',
    },
  },
  {
    id: { ro: 'dans-modern', hu: 'modern-tanc' },
    name: { ro: 'Dans modern', hu: 'Modern tánc' },
    group: 'Magic Dance',
    lead: 'Raluca Păvăluc',
    tone: 'red',
    seen: {
      ro: 'Mai multe grupe de vârstă. Magic Dance a dansat la Song 4 XMas, pe 18 decembrie 2025.',
      hu: 'Több korosztály számára. A Magic Dance a 2025. december 18-i Song 4 XMas műsorában lépett fel.',
    },
  },
  {
    id: { ro: 'dans-popular-romanesc', hu: 'roman-neptanc' },
    name: { ro: 'Muzică și dans popular românesc', hu: 'Román népzene és néptánc' },
    group: 'Ceatăra',
    lead: 'Adrian Pașca',
    tone: 'green',
    seen: {
      ro: 'Ansamblul Ceatăra a fost anunțat cu un concert de colinde la Castelul Károlyi, pe 17 decembrie 2026.',
      hu: 'A Ceatăra együttest 2026. december 17-ére hirdették meg kolindakoncerttel a Károlyi-kastélyba.',
    },
  },
  {
    id: { ro: 'chitara', hu: 'gitar' },
    name: { ro: 'Chitară', hu: 'Gitár' },
    lead: 'Bogáti-Bokor Ákos',
    tone: 'yellow',
    fee: { ro: 'taxă neprecizată, întreabă la sediu', hu: 'a díjról érdeklődjön a központban' },
    seen: {
      ro: 'Cercul a cântat la Song 4 XMas, pe 18 decembrie 2025. Este nevoie de instrument propriu la atelierul de vară.',
      hu: 'A kör a 2025. december 18-i Song 4 XMas műsorában játszott. A nyári műhelyhez saját hangszer kell.',
    },
  },
  {
    id: { ro: 'teatru-in-romana', hu: 'roman-szinjatszas' },
    name: { ro: 'Teatru în limba română', hu: 'Román nyelvű színjátszás' },
    group: 'M.E.E.M.',
    lead: 'Adrian Ștefănuți',
    tone: 'blue',
    seen: {
      ro: 'Înființat în martie 2012. Pentru adolescenți între 12 și 18 ani.',
      hu: '2012 márciusában alakult. 12–18 éves fiataloknak.',
    },
  },
  {
    id: { ro: 'teatru-in-maghiara', hu: 'magyar-szinjatszas' },
    name: { ro: 'Teatru în limba maghiară', hu: 'Magyar nyelvű színjátszás' },
    lead: 'Szolomájer Timea',
    tone: 'blue',
    seen: { ro: 'Secția maghiară a cercului de teatru.', hu: 'A színjátszó kör magyar tagozata.' },
  },
  {
    id: { ro: 'dans-popular-german', hu: 'nemet-neptanc' },
    name: { ro: 'Dans popular german', hu: 'Német néptánc' },
    lead: 'Szűcs Endre',
    tone: 'green',
    seen: {
      ro: 'Unul dintre cele trei cercuri de dans popular ale centrului.',
      hu: 'A központ három néptánckörének egyike.',
    },
  },
  {
    id: { ro: 'dans-popular-maghiar', hu: 'magyar-neptanc' },
    name: { ro: 'Dans popular maghiar', hu: 'Magyar néptánc' },
    tone: 'red',
    seen: {
      ro: 'Maier Reimond a coordonat atelierul de muzică și dans popular maghiar din august 2026.',
      hu: 'Maier Reimond vezette a 2026. augusztusi magyar zene- és néptáncműhelyt.',
    },
  },
]
