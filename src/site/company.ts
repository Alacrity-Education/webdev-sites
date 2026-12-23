/** Facts from https://autocsi.ro/, read on 23 December 2026. */
export const official = 'https://autocsi.ro/'
export const officialForm = 'https://autocsi.ro/contact.html'

/** What the garage asks for before it can help (from its page "Asistență"). */
export const details = [
  'Marca mașinii',
  'Tipul mașinii',
  'Anul fabricației',
  'Capacitate cilindrică',
  'Serie șasiu',
  'Putere kW',
  'Număr kilometri',
  'Problema dumneavoastră',
]

const email = 'autocsi2009@gmail.com'

export const company = {
  phone: { show: '0745 315 029', href: 'tel:+40745315029' },
  email,
  /** Opens the visitor's e-mail program with the list above, ready to fill in. */
  emailWithDetails: `mailto:${email}?subject=${encodeURIComponent('Asistență pentru mașina mea')}&body=${encodeURIComponent(
    details.map((d) => `${d}: `).join('\r\n'),
  )}`,
  street: 'Bulevardul Muncii nr. 12',
  city: '400641 Cluj-Napoca',
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Bulevardul Muncii 12, 400641 Cluj-Napoca')}`,
  taxId: 'RO25174878',
  register: 'J12/417/2009',
}
