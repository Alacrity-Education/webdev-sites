/** The 2026 calendar approved by the local council (decision 38 of 31 March 2026),
 *  with the dates that the later official announcements changed. */
export type CalItem = { start: string; end?: string; title: string; by: string; href?: string }
const CC = 'Casa de Cultură'
const SA = 'Școala de Artă'
const BM = 'Biblioteca Municipală'
const OR = 'Primăria, Consiliul Local și Centrul Cultural'

export const CALENDAR: CalItem[] = [
  { start: '2026-03-20', title: 'Zilele Francofoniei', by: BM },
  { start: '2026-03-20', title: '„Talente sighetene”, concurs de literatură pentru elevi', by: `${CC} și ${BM}` },
  { start: '2026-03-27', title: 'Ziua Mondială a Teatrului', by: CC },
  { start: '2026-04-01', title: 'Concert jubiliar 700 de ani, Seară daneză', by: '' },
  { start: '2026-04-01', end: '2026-04-05', title: 'Zilele lecturii și ale cărții pentru copii', by: BM },
  { start: '2026-04-05', title: 'Festival-concurs de cântece religioase', by: CC },
  { start: '2026-04-09', title: '„Lumină din lumină”, expoziție de icoane pe sticlă și artă populară', by: SA },
  { start: '2026-04-13', title: 'Paști în Maramureș', by: OR, href: '/festivaluri/pasti-in-maramures' },
  { start: '2026-04-29', title: 'Ziua Internațională a Dansului', by: `${CC} și ${SA}` },
  { start: '2026-05-09', title: 'Ziua Independenței, a Victoriei și a Europei', by: `Primăria, Consiliul Local și ${CC}` },
  { start: '2026-05-14', end: '2026-05-17', title: 'Sighet 700 și Festivalul Medieval „Eternul Maramureș”', by: `Primăria, Consiliul Local și ${CC}`, href: '/festivaluri/medieval-eternul-maramures' },
  { start: '2026-05-28', end: '2026-05-29', title: 'Festivalul Național de Cântece de Cătănie și Cântece Patriotice', by: `Primăria, Consiliul Local și ${CC}` },
  { start: '2026-06-01', title: 'Ziua Internațională a Copilului', by: OR },
  { start: '2026-06-01', end: '2026-06-03', title: '„O poveste pentru ziua ta, copil drag!”', by: BM },
  { start: '2026-06-05', title: 'Balul absolvenților', by: SA },
  { start: '2026-06-24', title: 'Ziua Internațională a Iei, Sânzienele', by: `${CC} și ${SA}` },
  { start: '2026-07-06', end: '2026-07-12', title: 'Zilele Maghiare', by: OR },
  { start: '2026-07-20', end: '2026-07-27', title: 'Sighet International Music Summer', by: OR },
  { start: '2026-08-01', end: '2026-08-09', title: 'Zilele Sighetului', by: OR },
  { start: '2026-08-01', title: 'Festivalul Internațional de Folclor „Mara”', by: OR, href: '/festivaluri/folclor-mara' },
  { start: '2026-08-15', end: '2026-08-16', title: 'Festivalul-concurs de folk „Floare de Colț”', by: OR, href: '/festivaluri/floare-de-colt' },
  { start: '2026-09-15', title: 'Început de stagiune pentru Ansamblul Folcloric „Mara”', by: `Centrul Cultural și ${CC}`, href: '/ansamblu-mara' },
  { start: '2026-09-24', end: '2026-09-26', title: 'Festivalul Internațional de Poezie', by: OR, href: '/festivaluri/poezie' },
  { start: '2026-10-01', title: 'Ziua Internațională a Persoanelor Vârstnice', by: CC },
  { start: '2026-10-09', title: 'Spectacol cu tineri interpreți vocali și instrumentali', by: CC },
  { start: '2026-11-11', title: 'Expoziție de pictură, sculptură, grafică și fotografie', by: CC },
  { start: '2026-11-13', title: 'Concursul Internațional „Viorel Costin”', by: CC, href: '/evenimente/concursul-viorel-costin-2026' },
  { start: '2026-11-16', title: 'Ziua Bibliotecii Municipale „Laurențiu Ulici”', by: BM, href: '/biblioteca-municipala' },
  { start: '2026-11-20', title: 'Aniversarea Ansamblului Folcloric „Mara”', by: CC, href: '/evenimente/ansamblul-mara-58-de-ani' },
  { start: '2026-11-30', title: 'Obiceiuri de Sfântul Andrei', by: `${CC} și ${SA}` },
  { start: '2026-12-01', title: 'Ziua Națională a României', by: `${CC} și ${SA}`, href: '/evenimente/ziua-nationala-2026' },
  { start: '2026-12-02', title: 'Concursul „Gheorghe Chivu”', by: SA, href: '/evenimente/concursul-gheorghe-chivu-2026' },
  { start: '2026-12-05', end: '2026-12-31', title: 'Poveste de Crăciun', by: CC, href: '/festivaluri/poveste-de-craciun' },
  { start: '2026-12-05', title: 'Spectacol de colinde, de Sfântul Nicolae', by: OR },
  { start: '2026-12-08', end: '2026-12-09', title: 'Festivalul Național „Maramureșul Voievodal”', by: CC, href: '/evenimente/maramuresul-voievodal-2026' },
  { start: '2026-12-09', end: '2026-12-13', title: '„Cu colinda la bibliotecă”', by: BM, href: '/biblioteca-municipala' },
  { start: '2026-12-17', title: '„Noapte de vis”, spectacol coregrafic', by: SA },
  { start: '2026-12-18', title: 'Concert de colinde', by: SA, href: '/evenimente/magia-craciunului-in-cantec-si-colind' },
  { start: '2026-12-27', title: 'Festivalul de Datini și Obiceiuri de Iarnă „Marmația”', by: `Consiliul Județean, ${OR}`, href: '/festivaluri/marmatia' },
]
