/** Contact data as published on exclusiv-lv.ro (contact.php and the route pages), read on 23 December 2026. */
export const OFFICIAL = 'https://www.exclusiv-lv.ro/'
export const READ = '23 decembrie 2026'
export const PHONE = '0361 429 229' // also the fax number
export const PHONE_ROUTES = '0361 429 049' // on the route pages
export const EMAIL = 'contactexclusiv.lv@gmail.com'
export const EMAIL_ROUTES = 'office@exclusiv-lv.ro' // on the route pages
export const ADDRESS = 'Str. Horia nr. 1/3, Satu Mare'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Strada%20Horia%201%2C%20Satu%20Mare'
export const PRESS_START = `${OFFICIAL}presa.html`
export const PRESS_END = `${OFFICIAL}images/Comunicat_de_Presa.pdf`

/** The only photograph of a vehicle on the official site (prezentare.html). */
export const COACH = {
  url: `${OFFICIAL}images/ok/2.jpg`,
  width: 800,
  height: 600,
  alt: 'Autocar argintiu Exclusiv LV, parcat',
}

/** servicii.html, "Inchirieri". */
export const VEHICLES: { name: string; seats: string; facts: string; note?: string }[] = [
  { name: 'Volkswagen LT 35', seats: '14', facts: 'Scaune rabatabile, CD/DVD player, monitor LCD' },
  {
    name: 'Volkswagen Crafter',
    seats: '12 sau 16',
    facts: 'Aer condiționat, perne de aer, 3\u00a0stele',
    note: 'Pagina oficială scrie și 16, și 12 locuri. Întrebați la telefon.',
  },
  { name: 'Autocar MAN', seats: '44', facts: 'DVD, frigider, bar, aer condiționat, 3\u00a0stele, an de fabricație 2008' },
  { name: 'Autobuz categoria I', seats: '44–46', facts: 'Aer forțat, scaune rabatabile, ABS, retarder' },
]
