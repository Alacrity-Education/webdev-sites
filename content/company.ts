/** Contact data shown on every page of nordikgroup.ro. */
export const OFFICIAL = 'https://nordikgroup.ro/'
/** The company's own English page. */
export const ENGLISH = 'https://nordikgroup.ro/index-en.html'
export const LEGAL = 'Nordik Group SRL'
export const STREET = 'Str. Cireașov nr. 35'
export const TOWN = 'Slatina, județul Olt'
export const PHONE = '0744 607 212'
export const FAX = '0249 435 590'
export const EMAIL = 'office@nordikgroup.ro'
export const REGISTER = 'J28/221/2001'
/** Searches the address. */
export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Strada Cireașov 35, Slatina, Olt')}`
/** Phone numbers by department. */
export const DEPARTMENTS: [name: string, phones: string[]][] = [
  ['Casă de expediții', ['0749 164 990', '0749 164 995', '0758 060 961', '0748 306 800', '0758 060 962']],
  ['Curierat rapid', ['0743 205 081', '0749 164 994', '0760 616 109']],
  ['Agent P.D.T. Intrastat', ['0749 164 995']],
]

const request = [
  'Bună ziua,',
  '',
  'Serviciul (transport, vamă, Intrastat sau curierat):',
  'Marfa, greutatea și dimensiunile:',
  'De unde pleacă și unde ajunge:',
  'Data:',
  'Firma și telefonul de contact:',
].join('\r\n')
/** Opens an e-mail with the headings of a request; nothing is sent from this site. */
export const REQUEST = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(request)}`
