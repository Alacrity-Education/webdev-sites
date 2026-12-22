import type { Text } from '@/site/routes'
import type { Hours } from '@/site/dates'

/** Everything here is on the official Contact, Kapcsolat and Service pages. */
export type Phone = { label: string; tel: string }
const phone = (label: string): Phone => ({ label, tel: `+4${label.replace(/\D/g, '')}` })

export const phones = {
  service: phone('0746 057 722'),
  service2: phone('0744 898 927'),
  itp: phone('0730 345 678'),
  import: phone('0744 707 025'),
  dacia: phone('0744 390 627'),
  atv: phone('0744 575 390'),
  indian: phone('0740 887 754'),
}
export type PhoneKey = keyof typeof phones

export const mails = {
  office: 'office@autosport-service.ro',
  service: 'service@autosport-service.ro',
  shop: 'magazin@autosport-service.ro',
  parts: 'piese@autosport-service.ro',
}

/** The two official contact pages print different ATV addresses; each language keeps its own page's. */
export const atvMail: Text = { ro: mails.shop, hu: 'birozsolt@autosport-service.ro' }

export const city: Text = { ro: 'Miercurea-\u2060Ciuc', hu: 'Csíkszereda' }
export const places = {
  service: { street: { ro: 'Str. Harghita nr.\u00a077', hu: 'Hargita utca 77.\u00a0szám' }, map: 'https://goo.gl/maps/CNYh66tM78DUaCys8' },
  shop: { street: { ro: 'Str. Kossuth Lajos nr.\u00a030', hu: 'Kossuth Lajos utca 30.\u00a0szám' }, map: 'https://goo.gl/maps/S7SbXgrVnby4w9iM7' },
}

/** Published for the service only. No holiday hours are published, so visitors are asked to call. */
export const hours: Hours = {
  week: [['08:00', '16:00'], ['08:00', '16:00'], ['08:00', '16:00'], ['08:00', '16:00'], ['08:00', '16:00'], null, null],
  special: { periods: [] },
  holidays: 'ask',
}
