/** Contact data from the Contact page of paul-trans.ro, read on 23 December 2026. */
export const OFFICIAL = 'https://www.paul-trans.ro/'
export const official = (path: string) => encodeURI(OFFICIAL + path)
export const LEGAL = 'SC Paul Trans SRL'
/** "Mobil - 24 / 24 h" */
export const MOBILE = '0766 060 384'
export const OFFICE = '0256 486 077'
export const FAX = '0256 211 407'
export const EMAIL = 'contact@paul-trans.ro'
export const CUI = 'RO13451525'
export const REG = 'J35/999/2000'
export const FACEBOOK = 'https://www.facebook.com/pages/Paul-Trans/129823023762370'
export const ADDRESS = ['Calea Șagului, DN 59 (E70), km 8+700 m', 'Parc Industrial Monlandys, Strada Palermo', 'Timișoara, jud. Timiș']
export const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Paul Trans SRL, Calea Șagului, Timișoara')}`
export const OFFER_FORM = official('Casa-exepeditii-Transport-marfa.html')
export const CONTACT_FORM = official('Contact-Casa-exepeditii-Transport-marfa.html')
export const PRIVACY = official('Transport-marfa-rapid_GDPR_124.html')
export const NEWS_ARCHIVE = official('Transport-marfa-Romania.html')

/** What the official quote form asks for, as an e-mail to fill in. */
export const OFFER_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere ofertă transport')}&body=${encodeURIComponent(
  ['Nume:', 'Firmă:', 'Telefon:', '', 'Locul plecării:', 'Data plecării:', 'Locul sosirii:', 'Data sosirii:', '', 'Marfa:', 'Cantitate:', 'Volum:', ''].join('\r\n'),
)}`
