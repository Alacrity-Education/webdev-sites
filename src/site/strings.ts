import type { Lang } from './routes'

const ro = {
  site: 'Filarmonica de Stat Târgu Mureș',
  siteLines: ['Filarmonica de Stat', 'Târgu Mureș'],
  skip: 'Sari la conținut',
  menu: 'Meniu',
  close: 'Închide',
  language: 'Limba',
  mainNav: 'Navigare principală',
  nav: {
    home: 'Acasă', concerts: 'Concerte', tickets: 'Bilete și vizită', about: 'Filarmonica',
    orchestra: 'Orchestra Simfonică', choir: 'Corul Mixt', quartet: 'Cvartetul „Tiberius”',
    conductors: 'Dirijori', festivals: 'Festivaluri', education: 'Concerte educative',
    gallery: 'Galerie', news: 'Noutăți', contact: 'Contact', publicInfo: 'Informații de interes public',
  },
  hallBig: 'Sala mare a Palatului Culturii',
  hallSmall: 'Sala mică a Palatului Culturii',
  types: {
    simfonic: 'Simfonic', vocal: 'Vocal-simfonic', opera: 'Operă', cameral: 'Cameral',
    recital: 'Recital', coral: 'Coral', educativ: 'Educativ', eveniment: 'Eveniment',
  },
  groups: { all: 'Toate', simfonic: 'Simfonic, vocal, operă', cameral: 'Cameral, recital', coral: 'Coral', educativ: 'Educativ' },
  filter: 'Alege genul',
  at: 'ora',
  next: 'Următorul concert',
  details: 'Detalii concert',
  ticketsOnline: 'Bilete pe Eventbook',
  ticketsCheck: 'Disponibilitate pe Eventbook',
  opensEventbook: '(site extern, eventbook.ro)',
  external: '(site extern)',
  cancelled: 'Anulat',
  past: 'Concert încheiat',
  pastText: 'Acest concert a avut loc. Îl păstrăm aici ca parte a arhivei stagiunii.',
  noneUpcoming: 'Nu mai sunt concerte anunțate în programul preluat pe acest site. Programul actualizat este pe site-ul oficial al Filarmonicii.',
  noneInGroup: 'Niciun concert din acest gen în perioada afișată.',
  official: 'site-ul oficial',
  pdf: 'PDF',
  lei: 'lei',
}
type Strings = typeof ro

const hu: Strings = {
  site: 'Marosvásárhelyi Állami Filharmónia',
  siteLines: ['Állami Filharmónia', 'Marosvásárhely'],
  skip: 'Ugrás a tartalomra',
  menu: 'Menü',
  close: 'Bezárás',
  language: 'Nyelv',
  mainNav: 'Főmenü',
  nav: {
    home: 'Főoldal', concerts: 'Hangversenyek', tickets: 'Jegyek és látogatás', about: 'Filharmónia',
    orchestra: 'Szimfonikus Zenekar', choir: 'Vegyeskar', quartet: '„Tiberius” Vonósnégyes',
    conductors: 'Karmesterek', festivals: 'Fesztiválok', education: 'Nevelőhangversenyek',
    gallery: 'Galéria', news: 'Hírek', contact: 'Kapcsolat', publicInfo: 'Közérdekű információk',
  },
  hallBig: 'A Kultúrpalota Nagyterme',
  hallSmall: 'A Kultúrpalota Kisterme',
  types: {
    simfonic: 'Szimfonikus', vocal: 'Vokálszimfonikus', opera: 'Opera', cameral: 'Kamarazene',
    recital: 'Szólóest', coral: 'Kórus', educativ: 'Nevelőhangverseny', eveniment: 'Esemény',
  },
  groups: { all: 'Mind', simfonic: 'Szimfonikus, vokális, opera', cameral: 'Kamarazene, szólóest', coral: 'Kórus', educativ: 'Nevelőhangverseny' },
  filter: 'Válasszon műfajt',
  at: '',
  next: 'Következő hangverseny',
  details: 'Részletek',
  ticketsOnline: 'Jegyek az Eventbookon',
  ticketsCheck: 'Elérhetőség az Eventbookon',
  opensEventbook: '(külső oldal, eventbook.ro)',
  external: '(külső oldal)',
  cancelled: 'Törölve',
  past: 'Lezajlott hangverseny',
  pastText: 'Ez a hangverseny már lezajlott. Az évad archívumának részeként őrizzük meg itt.',
  noneUpcoming: 'Az itt közölt műsorban nincs több meghirdetett hangverseny. A friss műsor a Filharmónia hivatalos oldalán olvasható.',
  noneInGroup: 'Ebben a műfajban nincs hangverseny a megjelenített időszakban.',
  official: 'hivatalos oldal',
  pdf: 'PDF',
  lei: 'lej',
}

export const t = (lang: Lang): Strings => (lang === 'ro' ? ro : hu)
/** "ora 19:00" / "19:00 óra" */
export const atTime = (lang: Lang, time: string) => (lang === 'ro' ? `ora ${time}` : `${time} óra`)
