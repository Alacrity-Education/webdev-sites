export const NAME = 'Ako Cecic'
export const LEGAL_NAME = 'S.C. Ako Cecic S.R.L.'
export const EMAIL = 'office@akocecic.ro'
/** Shown as text in the footer. */
export const OFFICIAL = 'akocecic.ro'

/** Set these when the company supplies them; until then the pages show "de completat de firmă". */
export const PHONE: string = ''
export const ADDRESS: string = ''

/** Outlines in public/brand/tari.svg; x and y place the name on the shared 1000 x 531 drawing. */
export const COUNTRIES = [
  { id: 'cz', name: 'Cehia', x: 292, y: 112, box: '143 0 317 190' },
  { id: 'sk', name: 'Slovacia', x: 471, y: 192, box: '355 110 277 141' },
  { id: 'at', name: 'Austria', x: 262, y: 256, box: '0 146 379 195' },
  { id: 'ro', name: 'România', x: 765, y: 375, box: '516 189 484 342' },
] as const

/** What helps the company answer a request for an offer. */
export const REQUEST = [
  'Locul de încărcare și locul de descărcare',
  'Ce marfă aveți și cum este ambalată',
  'Greutatea și dimensiunile',
  'Data la care marfa poate fi încărcată',
  'Pentru marfă ADR: numărul ONU și clasa de pericol',
  'Un număr de telefon la care să primiți răspuns',
]

const body = [
  'Bună ziua,',
  '',
  'Vă rog să îmi trimiteți o ofertă de transport:',
  '',
  'Loc de încărcare: ',
  'Loc de descărcare: ',
  'Marfa și ambalajul: ',
  'Greutate și dimensiuni: ',
  'Data încărcării: ',
  'Marfă ADR (număr ONU, clasă): ',
  'Telefon: ',
].join('\r\n')
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă transport')}&body=${encodeURIComponent(body)}`
