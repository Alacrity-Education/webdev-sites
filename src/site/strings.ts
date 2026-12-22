import type { Lang } from './routes'

const ro = {
  site: 'Filarmonica Arad',
  skip: 'Sari la conținut',
  menu: 'Meniu',
  close: 'Închide',
  language: 'Limba',
  mainNav: 'Meniu principal',
  footerNav: 'Harta site-ului',
  nav: {
    home: 'Acasă', events: 'Evenimente', tickets: 'Bilete și abonamente', history: 'Istoric', orchestra: 'Orchestră',
    choir: 'Corul', management: 'Conducere', conductors: 'Dirijori', careers: 'Cariere', news: 'Noutăți',
    projects: 'Proiecte culturale', education: 'Educație', info: 'Informații publice', hire: 'Rezervare spații', contact: 'Contact',
  },
  about: 'Despre noi',
  hall: 'Sala Palatului Cultural',
  types: { simfonic: 'Concert simfonic', vocal: 'Concert vocal-simfonic', cameral: 'Recital cameral', coral: 'Concert coral' },
  groups: { all: 'Toate', simfonic: 'Simfonic și vocal-simfonic', cameral: 'Cameral', coral: 'Coral' },
  filter: 'Alege genul',
  next: 'Următorul concert',
  details: 'Detalii',
  buy: 'Cumpără bilete',
  onBilete: '(site extern, bilete.ro)',
  external: '(site extern)',
  externalShort: 'site extern',
  past: 'Concert încheiat',
  pastText: 'Acest concert a avut loc.',
  noneUpcoming: 'Nu mai sunt concerte anunțate în programul preluat aici. Programul la zi este pe site-ul oficial al Filarmonicii.',
  noneInGroup: 'Niciun concert din acest gen în perioada afișată.',
  official: 'Programul oficial',
}
type Strings = typeof ro

const en: Strings = {
  site: 'Arad Philharmonic',
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  language: 'Language',
  mainNav: 'Main menu',
  footerNav: 'Site map',
  nav: {
    home: 'Home', events: 'Events', tickets: 'Tickets and subscriptions', history: 'History', orchestra: 'Orchestra',
    choir: 'Choir', management: 'Management', conductors: 'Conductors', careers: 'Careers', news: 'Latest news',
    projects: 'Cultural projects', education: 'Education', info: 'Public information', hire: 'Venue hire', contact: 'Contact',
  },
  about: 'About us',
  hall: 'Palace of Culture, Concert Hall',
  types: { simfonic: 'Symphonic concert', vocal: 'Choral-symphonic concert', cameral: 'Chamber recital', coral: 'Choral concert' },
  groups: { all: 'All', simfonic: 'Symphonic and choral-symphonic', cameral: 'Chamber', coral: 'Choral' },
  filter: 'Choose a type',
  next: 'Next concert',
  details: 'Details',
  buy: 'Buy tickets',
  onBilete: '(external website, bilete.ro)',
  external: '(external website)',
  externalShort: 'external website',
  past: 'Past concert',
  pastText: 'This concert has taken place.',
  noneUpcoming: 'No further concerts were announced in the programme read for this site. The current programme is on the Philharmonic’s official website.',
  noneInGroup: 'No concerts of this type in the period shown.',
  official: 'Official programme',
}

export const t = (lang: Lang): Strings => (lang === 'ro' ? ro : en)
/** "ora 19:00" / "19:00" */
export const atTime = (lang: Lang, time: string) => (lang === 'ro' ? `ora ${time}` : time)
