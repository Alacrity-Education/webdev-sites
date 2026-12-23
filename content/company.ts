import type { Both } from '@/lib/i18n'

/** Source: https://www.favorittrans.ro/elerhetoseg.php and /contact.php */
export const OFFICIAL = 'https://www.favorittrans.ro/'
export const LOGO = `${OFFICIAL}images/favorit-trans-logo.png`
export const EU_STRIP = `${OFFICIAL}images/image.png`
export const FACEBOOK = 'https://www.facebook.com/favorittrans'

export const EMAIL = 'favorittrans@yahoo.com'
export const EMAIL_GROUPS = 'favorittrans1@gmail.com'

export type Phone = { n: string; hours: string; kind: Both }
export const LANDLINE: Phone = { n: '0266 364 562', hours: '8–16', kind: { hu: 'Telefon/Fax', ro: 'Telefon/Fax' } }
export const MOBILE: Phone = { n: '0744 621 785', hours: '8–18', kind: { hu: 'Mobil', ro: 'Mobil' } }
export const MOBILE_2: Phone = { n: '0758 050 971', hours: '8–16', kind: { hu: 'Mobil', ro: 'Mobil' } }
export const PHONES = [MOBILE, MOBILE_2, LANDLINE]

export const OFFICE: Both<{ street: string; hint: string; town: string; county: string }> = {
  hu: { street: 'Nicolae Bălcescu utca 11.\u00a0szám', hint: 'a Maros Szálloda mellett', town: '535500 Gyergyószentmiklós', county: 'Hargita megye' },
  ro: { street: 'Str. Nicolae Bălcescu nr. 11', hint: 'lângă Hotelul Mureș', town: '535500 Gheorgheni', county: 'Jud. Harghita' },
}
export const SEAT: Both<{ street: string; town: string; county: string }> = {
  hu: { street: 'Bernád utca 26.\u00a0szám', town: '537250 Gyergyóremete', county: 'Hargita megye' },
  ro: { street: 'Str. Bernád nr. 26', town: '537250 Remetea', county: 'Jud. Harghita' },
}
export const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Nicolae Bălcescu 11, 535500 Gheorgheni')

export const VISIT: Both = {
  hu: 'Hívjon, mielőtt az irodába jön.',
  ro: 'Sunați înainte de a veni la birou.',
}

/** Opens the visitor's own mail program with the questions an offer depends on. */
export const OFFER_MAIL: Both = {
  hu: mail('Autóbuszbérlés', ['Indulás helye:', 'Célállomás:', 'Dátum és időpont:', 'Utasok száma:', 'Telefonszám:']),
  ro: mail('Închiriere autobuz', ['Locul plecării:', 'Destinația:', 'Data și ora:', 'Numărul de persoane:', 'Telefon:']),
}
function mail(subject: string, lines: string[]) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`
}
