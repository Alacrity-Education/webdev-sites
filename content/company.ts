/** Company data as published on tyrael-spedition.ro (home, servicii.php, contact.php), 23 December 2026. */
export const OFFICIAL = 'https://tyrael-spedition.ro/'
export const PHONE = '0748 170 707'
export const LANDLINE = '0250 711 967'
export const EMAIL = 'office@tyrael-spedition.ro'
export const LEGAL = { name: 'Tyrael Spedition SRL', vat: 'RO27862296', register: 'J38/460/2010' }

export type LoadId = 'marfuri-generale' | 'utilaje-agricole' | 'autovehicule' | 'constructii'
export const services: { id: LoadId; name: string; short: string; about: string; subject: string }[] = [
  { id: 'marfuri-generale', name: 'Mărfuri generale', short: 'Mărfuri generale', about: 'Compania noastră se axează în general pe transportul de mărfuri generale.', subject: 'Cerere de ofertă: mărfuri generale' },
  { id: 'utilaje-agricole', name: 'Utilaje agricole', short: 'Utilaje agricole', about: 'Efectuăm și transporturi de utilaje agricole.', subject: 'Cerere de ofertă: utilaje agricole' },
  { id: 'autovehicule', name: 'Autovehicule', short: 'Autovehicule', about: 'Efectuăm și transporturi de autovehicule.', subject: 'Cerere de ofertă: autovehicule' },
  { id: 'constructii', name: 'Construcții și alte domenii', short: 'Construcții', about: 'Efectuăm transporturi specializate în construcții sau în diferite domenii.', subject: 'Cerere de ofertă: construcții' },
]

const body = ['Ce trebuie transportat:', 'De unde:', 'Până unde:', 'Când:', 'Telefonul meu:'].join('\r\n')
export const offerHref = (subject = 'Cerere de ofertă') =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
