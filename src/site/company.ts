export type Phone = { show: string; href: string; who: string }
const phone = (show: string, who: string): Phone => ({ show, href: `tel:+4${show.replace(/\D/g, '')}`, who })

export const official = 'https://mccautoglass.ro/'
export const phones = [
  phone('0734 310 330', 'Marian Bratu'),
  phone('0723 136 590', 'Marian Bratu'),
  phone('0722 246 181', 'Cristian Lungu'),
]
export const fax = '021 407 52 64'
export const email = 'office@mccautoglass.ro'
export const street = 'Strada Spătaru Preda nr. 7A'
export const area = 'sector 5, București'
export const mapSearch =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Strada Spătaru Preda 7A, Sector 5, București')
/** The year in which the firm published its opening hours, guarantee and makes of glass. */
export const published = '2010'
export const brands = ['Sekurit Saint-Gobain', 'Guardian', 'Splintex', 'Pilkington']
