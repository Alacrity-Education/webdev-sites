/** Facts from mcdaniels.ro (home, contact, program, anunturi). */
export const OFFICIAL = 'https://www.mcdaniels.ro/'
export const FACEBOOK = 'https://www.facebook.com/mc.daniels.srl'
export const NAME = 'SC MC DANIELS SRL'
export const PHONE = '0752 009 584'
export const PHONE_HOURS = 'luni–vineri, 09:00–16:00'
export const FAX = '0361 814 321'
export const MAIL = 'careimcd@yahoo.com'

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const PLACES = [
  { label: 'Punct de lucru', street: 'Calea Armatei Române nr. 10', town: 'Carei', map: map('Calea Armatei Române 10, Carei, Satu Mare') },
  { label: 'Adresa', street: 'Str. Vasile Lupu nr. 6/7', town: 'Satu Mare', map: map('Strada Vasile Lupu 6, Satu Mare') },
]

export const MINIBUS_SEATS = '14–30'
export const COACH_SEATS = '50–68'
