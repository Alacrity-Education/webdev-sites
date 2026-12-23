/** Facts from http://msamotors.ro/ (all five pages), read on 23 December 2026. */
export type Phone = { show: string; href: string }
const phone = (show: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}` })

export const official = 'http://msamotors.ro/'
export const company = {
  name: 'MSA Motors',
  phones: [phone('0723 618 288'), phone('0723 260 184')],
  email: 'msamotors@yahoo.com',
  street: 'Str. Chimiștilor nr. 2',
  town: 'Timișoara',
  facebook: 'https://www.facebook.com/msamotors',
  /** The point marked on the map of the firm's contact page. */
  map: 'https://www.google.com/maps/search/?api=1&query=45.742058,21.258331',
}

/** The firm's own notice about smart 2 tachographs, published in June 2024. */
export const smart2 = [
  { iso: '2023-08-21', date: '21 august 2023', text: 'În toate vehiculele nou înmatriculate, național și internațional' },
  { iso: '2025-01-01', date: '1 ianuarie 2025', text: 'În toate vehiculele de transport internațional care au tahografe 1B și analogice' },
  { iso: '2025-08-21', date: '21 august 2025', text: 'În toate vehiculele de transport internațional care au tahografe smart 1' },
  { iso: '2026-07-01', date: '1 iulie 2026', text: 'În toate vehiculele de marfă de peste 2,5 tone, numai pentru transportul internațional' },
]
