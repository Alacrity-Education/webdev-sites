import type { Tr } from './i18n'

export const OFFICIAL = 'https://www.tam.ro/'
/** The day the official website was read. */
export const READ = '2026-12-22'
export const ENTERTIX = 'https://www.entertix.ro/'
export const TEATRUVR = 'https://teatruvr.ro/'
export const BOOKING = { label: '0725 112 225', href: 'tel:+40725112225' }
export const DESK = { label: '0753 319 510', href: 'tel:+40753319510' }
export const ADDRESS = ['Str. Kőrösi Csoma Sándor nr.\u00a010', '520009 Sfântu Gheorghe, jud. Covasna']
/** The theatre in OpenStreetMap. */
export const MAP = 'https://www.openstreetmap.org/node/2708611371#map=18/45.86786/25.78840'
export const SOCIAL: [string, string][] = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=61566343011498'],
  ['Instagram', 'https://www.instagram.com/teatrulandreimuresanu/'],
  ['TikTok', 'https://www.tiktok.com/@teatrulandreimuresanu'],
]
export const PARTNERS = ['Observatorul de Covasna', 'Mesagerul de Covasna', 'Radio WE', 'laSfantuGheorghe.ro']

const FILES = 'https://www.tam.ro/_files/ugd/cf1fd8_'
export const PROGRAMME_PDF = { month: '2026-11', url: FILES + '652b69c5057d459e9feaca000e60976b.pdf' }
export const REPORT_2022 = FILES + '082cc9cdeed942a0bc908c23fbe56040.pdf'
export const REPORT_2023 = FILES + 'f312423b816949c2809112a4315ed479.pdf'
export const PLANS = 'https://www.tam.ro/_files/archives/3bd033_dc4b0672b5c8438ea0ec2ce01ffc6f9a.zip?dn=Schite%203D%20TAM.zip'
export const RELEASE_EVA = FILES + '1fd4f6821a5e471d8e14a507f95ce3e1.pdf'
export const RELEASE_PETER = FILES + '0f0d5cc303294d4f8c78f754ab2c62c5.pdf'

export type Place = 'tam' | 'masca' | 'fabrica' | 'brasov'
export const PLACES: Record<Place, Tr> = {
  tam: { ro: 'Sala TAM', en: 'TAM hall', hu: 'TAM terem' },
  masca: { ro: 'Teatrul Masca', en: 'Masca Theatre', hu: 'Masca Színház' },
  fabrica: { ro: 'Fabrica de Țigarete, Str. Kós Károly nr.\u00a021', en: 'Fabrica de Țigarete, Str. Kós Károly 21', hu: 'Fabrica de Țigarete, Kós Károly utca 21.' },
  brasov: { ro: 'Brașov', en: 'Brașov', hu: 'Brassó' },
}
/** `slug` is a show of the repertoire; the others carry their own title. */
export type Event = { date: string; until?: string; time: string; place: Place; slug?: string; title?: Tr; by?: Tr }
const same = (s: string): Tr => ({ ro: s, en: s, hu: s })

/** From the November 2026 programme and the theatre's event pages, October to December 2026. */
export const EVENTS: Event[] = [
  { date: '2026-10-11', time: '19:00', place: 'tam', slug: 'un-tramvai-numit-dorinta' },
  { date: '2026-10-12', time: '19:00', place: 'tam', slug: 'un-tramvai-numit-dorinta' },
  { date: '2026-10-13', time: '19:00', place: 'tam', slug: 'un-tramvai-numit-dorinta' },
  { date: '2026-10-14', time: '19:00', place: 'tam', slug: 'un-tramvai-numit-dorinta' },
  { date: '2026-10-17', time: '19:00', place: 'masca', slug: 'mein-kampf' },
  { date: '2026-10-18', time: '19:00', place: 'masca', slug: 'mein-kampf' },
  { date: '2026-10-22', time: '19:00', place: 'tam', slug: 'un-ras-de-pomana' },
  { date: '2026-10-27', time: '19:00', place: 'fabrica', slug: 'tristetea-si-bucuria-din-viata-girafelor' },
  { date: '2026-11-07', time: '19:00', place: 'tam', title: same('Viață în lucru'), by: { ro: 'de Alex Bogdan, regia Alex Bogdan. Turneu AFCN', en: 'by Alex Bogdan, directed by Alex Bogdan. AFCN tour', hu: 'írta és rendezte: Alex Bogdan. AFCN-turné' } },
  { date: '2026-11-12', time: '19:00', place: 'tam', slug: 'mein-kampf' },
  { date: '2026-11-18', time: '19:00', place: 'tam', slug: 'un-tramvai-numit-dorinta' },
  { date: '2026-11-20', time: '19:00', place: 'tam', title: same('Polyxena'), by: { ro: 'by FOX ON ICE. Forumul Cultural Austriac', en: 'by FOX ON ICE. Austrian Cultural Forum', hu: 'by FOX ON ICE. Osztrák Kulturális Fórum' } },
  { date: '2026-11-22', time: '19:00', place: 'brasov', slug: 'mobila-si-durere' },
  { date: '2026-11-25', time: '19:00', place: 'tam', slug: 'un-ras-de-pomana' },
  { date: '2026-11-30', time: '19:00', place: 'tam', slug: 'ultima-vara-de-pace' },
  { date: '2026-12-01', time: '19:00', place: 'tam', title: same('Răscoala'), by: { ro: 'după Liviu Rebreanu', en: 'after Liviu Rebreanu', hu: 'Liviu Rebreanu nyomán' } },
  { date: '2026-12-04', time: '19:00', place: 'fabrica', slug: 'tristetea-si-bucuria-din-viata-girafelor' },
  { date: '2026-12-12', until: '2026-12-13', time: '10:00', place: 'fabrica', title: { ro: 'Târg de Crăciun', en: 'Christmas fair', hu: 'Karácsonyi vásár' }, by: { ro: '12 decembrie, ora 10:00 – 13 decembrie, ora 18:00', en: '12 December, 10:00 – 13 December, 18:00', hu: 'december 12., 10:00 – december 13., 18:00' } },
  { date: '2026-12-17', time: '19:00', place: 'tam', slug: 'romanian-greatest-hits' },
  { date: '2026-12-18', time: '19:00', place: 'tam', slug: 'romanian-greatest-hits' },
]

/** Listed under "Echipa TAM"; `match` finds the other ways the casts write the name. */
export const TEAM: { name: string; match: RegExp }[] = [
  { name: 'Sergiu Aliuș', match: /Sergiu Aliuș/ },
  { name: 'Costi Apostol', match: /Costi Apostol/ },
  { name: 'Nicholas Cațianis', match: /Nicholas Cațianis/ },
  { name: 'Mona Codreanu', match: /Mona Codreanu/ },
  { name: 'Alexandrina I. Costea', match: /(Ioana|Alexandrina)[ -].*Costea|Ioana Costea/ },
  { name: 'Ion Fiscuteanu Jr.', match: /Ion Fiscuteanu/ },
  { name: 'Oana Jipa', match: /Oana Jipa/ },
  { name: 'Robert Brage', match: /Robert Brage/ },
  { name: 'Sebastian Marina', match: /Sebastian Marina/ },
  { name: 'Anastasia Florea', match: /Anastasia Florea/ },
  { name: 'Mădălina Mușat', match: /Mădălina Mușat/ },
  { name: 'Camelia Paraschiv', match: /Camelia Paraschiv/ },
  { name: 'Anca Pitaru', match: /Anca Pitaru/ },
  { name: 'Daniel Rizea', match: /Daniel Rizea/ },
  { name: 'Iulian Trăistaru', match: /Iulian Trăistaru/ },
  { name: 'Eduard Crucianu', match: /Eduard Crucianu/ },
]
