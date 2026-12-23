/** Facts published by the firm on its own pages, in one place. */
export const NAME = 'Amex Logistic'
export const PHONE = '0757 063 406'
export const EMAIL = 'nicu.bacioiu@amexlogistic.ro'
export const ADDRESS = ['T12, parcela 59/38', 'Bragadiru, județul Ilfov']
export const HOURS = 'Luni–vineri, 09:00–17:00'
export const OFFICIAL = 'amexlogistic.ro'

/** What the firm asks for in a quote request, in its own order. */
export const QUOTE_FIELDS = [
  { title: 'Marfa', items: ['Tipul mărfii', 'Cantitatea', 'Greutatea', 'Lățimea și înălțimea'] },
  { title: 'Traseul', items: ['Țara de origine', 'Destinația'] },
  { title: 'Datele dvs.', items: ['Numele', 'Adresa de e-mail', 'Telefonul'] },
]

const lines = [
  'Bună ziua,', '', 'Vă rog să îmi trimiteți o cotație pentru:', '',
  'Tipul mărfii: ', 'Cantitatea: ', 'Greutatea: ', 'Lățimea: ', 'Înălțimea: ', 'Țara de origine: ', 'Destinația: ', '',
  'Nume: ', 'Telefon: ',
]
export const QUOTE_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de cotație')}&body=${encodeURIComponent(lines.join('\r\n'))}`
