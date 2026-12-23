/** Contact data as published on transilvaniapost.ro, read on 23 December 2026. */
export const OFFICIAL = 'https://transilvaniapost.ro/'
export const READ = '23 decembrie 2026'
export const NAME = 'Transilvania Post'
export const LEGAL = 'TRANSILVANIA POST S.R.L.'
export const CUI = 'RO24923593'
export const REG = 'J12/7/2009'
export const SEAT = 'Str. Turturicii nr. 3, ap. 21, Cluj-Napoca'

export const TRACK = OFFICIAL + 'awb'
export const EASYAWB = 'https://app.transilvaniapost.ro'

export const DISPATCH = 'dispecerat@transilvaniapost.ro'
export const OFFICE = 'office@transilvaniapost.ro'
export const PHONE = '0734 440 550'

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const branches = [
  {
    id: 'cluj', town: 'Cluj-Napoca', street: 'Str. Calea Baciului nr. 1-3',
    phones: ['0734 440 550', '0734 440 560'], hours: '08:00-17:00', mails: [DISPATCH, OFFICE],
    map: map('Calea Baciului 1-3, Cluj-Napoca'),
  },
  {
    id: 'timisoara', town: 'Timișoara', street: 'Str. Stan Vidrighin nr. 18',
    phones: ['0734 440 551', '0734 440 560'], hours: '08:00-16:00', mails: [DISPATCH],
    map: map('Strada Stan Vidrighin 18, Timișoara'),
  },
] as const

export const docs = {
  terms: OFFICIAL + 'Conditii_generale_TRP-1.pdf',
  gdpr: OFFICIAL + 'pagini/gdpr.html',
  clients: OFFICIAL + 'pagini/informare_client.html',
  cookies: OFFICIAL + 'politica_cookies.pdf',
  recruit: OFFICIAL + 'pagini/informare_recrutare.pdf',
  anpc: 'https://anpc.ro',
  sal: 'https://anpc.ro/ce-este-sal/',
}

/** The card the company shows on its own home page. */
export const card = {
  url: OFFICIAL + 'images/craciun2027.jpg', width: 1600, height: 1600,
  alt: 'Felicitarea companiei: o dubă Transilvania Post pe un drum înzăpezit, sub un cer de noapte cu lună plină și un liliac în zbor',
}
