/** Facts from daghemana.ro. None of its pages carries a date. */
export const OFFICIAL = 'https://daghemana.ro/'
export const READ = '23 decembrie 2026'
export const NAME = 'SC DAGHEMANA COM SRL'
export const STREET = 'str. Laminoriștilor 90'
export const TOWN = 'Câmpia Turzii, jud. Cluj'
/** In the order of the official contact page, which does not say what each number is for. */
export const PHONES = ['0264 366 767', '0722 246 231', '0743 056 176'] as const
export const MAIL = 'autogara_campia_turzii@yahoo.com'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Str.+Laminori%C8%99tilor+90%2C+C%C3%A2mpia+Turzii%2C+Cluj'

export const COACH_SEATS = '53–56'
export const MINIBUS_SEATS = '19–22'

export const official = {
  home: { label: 'Pagina gazdă', url: OFFICIAL },
  about: { label: 'Despre noi', url: `${OFFICIAL}inchirieri-microbuse-cluj-napoca.html` },
  station: { label: 'Autogara', url: `${OFFICIAL}inchirieri-autocare-microbuse-cluj-turda.html` },
  fleet: { label: 'Parc auto', url: `${OFFICIAL}inchirieri-autocare-microbuse-targu-mures-ludus.html` },
  contact: { label: 'Contact', url: `${OFFICIAL}inchirieri-autocare-microbuse-alba-iulia-aiud.html` },
}

/** "Dus" and "Întors" are the printed column names; the page does not say which end each leaves from. */
export const timetable = [
  { to: 'Pădureni', out: ['8:00', '12:00', '15:50', '23:40'], back: ['6:00', '10:00', '14:00', '22:00'] },
  { to: 'Urca', out: ['8:00', '12:00', '15:50', '23:40'], back: ['6:25', '9:05', '14:05', '22:05'] },
  { to: 'Ceanu Mare', out: ['8:00', '13:00', '15:50', '23:40'], back: ['6:00', '10:00', '14:00', '22:00'] },
]
