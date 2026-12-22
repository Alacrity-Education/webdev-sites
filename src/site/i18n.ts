export const LANGS = ['ro', 'en', 'hu'] as const
export type Lang = (typeof LANGS)[number]
export type Tr<T = string> = Record<Lang, T>

/** Every page and its address in each language. Shows and past productions add their slug. */
export const PAGES = {
  home: { ro: '', en: '', hu: '' },
  about: { ro: 'despre', en: 'about', hu: 'rolunk' },
  halls: { ro: 'sali', en: 'halls', hu: 'termek' },
  team: { ro: 'echipa', en: 'team', hu: 'tarsulat' },
  info: { ro: 'informatii-publice', en: 'public-information', hu: 'kozerdeku-informaciok' },
  programme: { ro: 'program', en: 'programme', hu: 'program' },
  shows: { ro: 'repertoriu', en: 'repertoire', hu: 'repertoar' },
  festivals: { ro: 'festivaluri', en: 'festivals', hu: 'fesztivalok' },
  archive: { ro: 'arhiva', en: 'archive', hu: 'archivum' },
  press: { ro: 'presa', en: 'press', hu: 'sajto' },
  tickets: { ro: 'bilete', en: 'tickets', hu: 'jegyek' },
  contact: { ro: 'contact', en: 'contact', hu: 'kapcsolat' },
} satisfies Record<string, Tr>
export type PageKey = keyof typeof PAGES

export const href = (lang: Lang, page: PageKey, slug?: string) => {
  const path = [lang === 'ro' ? '' : lang, PAGES[page][lang], slug ?? ''].filter(Boolean).join('/')
  return '/' + path
}

/** Keeps "într-o" and "site-ul" on one line: browsers break after the hyphen. */
export const keep = (s: string) => s.replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')

const LOCALE: Tr = { ro: 'ro-RO', en: 'en-GB', hu: 'hu-HU' }
const utc = (d: string) => new Date(d + 'T12:00:00Z')
export const formatDate = (lang: Lang, d: string) =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(utc(d))
export const dayAndMonth = (lang: Lang, d: string) =>
  new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(utc(d))
export const weekday = (lang: Lang, d: string) =>
  new Intl.DateTimeFormat(LOCALE[lang], { weekday: 'long', timeZone: 'UTC' }).format(utc(d))
export const monthYear = (lang: Lang, ym: string) => {
  const s = new Intl.DateTimeFormat(LOCALE[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(utc(ym + '-01'))
  return s[0]!.toUpperCase() + s.slice(1)
}
/** "19 și 20 decembrie 2025"; days of one run may fall in two months. */
export const formatDays = (lang: Lang, days: string[]) => {
  const and = { ro: ' și ', en: ' and ', hu: ' és ' }[lang]
  const one = days.length === 1
  if (one) return formatDate(lang, days[0]!)
  const same = days.every((d) => d.slice(0, 7) === days[0]!.slice(0, 7))
  const n = (d: string) => String(Number(d.slice(8)))
  const join = (l: string[]) => l.slice(0, -1).join(', ') + and + l.at(-1)
  if (!same) return join(days.map((d) => formatDate(lang, d)))
  if (lang === 'hu') {
    const [year, month] = formatDate('hu', days[0]!).split(' ')
    return `${year} ${month} ${join(days.map((d) => n(d) + '.'))}`
  }
  return `${join(days.slice(0, -1).map(n).concat(formatDate(lang, days.at(-1)!)))}`
}
export const duration = (lang: Lang, min: number) => {
  const h = Math.floor(min / 60)
  const m = min % 60
  const hours = { ro: h === 1 ? '1 oră' : `${h} ore`, en: h === 1 ? '1 hour' : `${h} hours`, hu: `${h} óra` }[lang]
  const mins = { ro: `${m}${m > 19 ? ' de' : ''} minute`, en: `${m} minutes`, hu: `${m} perc` }[lang]
  return m ? `${hours} ${lang === 'ro' ? 'și ' : ''}${mins}` : hours
}

export const ROLES: Record<string, Tr> = {
  author: { ro: 'Autor', en: 'Author', hu: 'Szerző' },
  translation: { ro: 'Traducerea', en: 'Translation', hu: 'Fordítás' },
  adaptation: { ro: 'Adaptarea', en: 'Adaptation', hu: 'Adaptáció' },
  director: { ro: 'Regia', en: 'Director', hu: 'Rendező' },
  directorTextConcept: { ro: 'Regie, text, concept', en: 'Direction, text, concept', hu: 'Rendezés, szöveg, koncepció' },
  textDirector: { ro: 'Text și regie', en: 'Text and direction', hu: 'Szöveg és rendezés' },
  directorChoreo: { ro: 'Regia și coregrafia', en: 'Direction and choreography', hu: 'Rendezés és koreográfia' },
  directorSet: { ro: 'Regia și scenografia', en: 'Direction and set design', hu: 'Rendezés és díszlet' },
  directorMusic: { ro: 'Regia și selecția muzicală', en: 'Direction and musical selection', hu: 'Rendezés és zenei válogatás' },
  assistant: { ro: 'Asistent de regie', en: 'Assistant director', hu: 'Rendezőasszisztens' },
  associate: { ro: 'Regizor asociat și dramaturg', en: 'Associate director and dramaturg', hu: 'Társrendező és dramaturg' },
  dramaturgy: { ro: 'Dramaturgia', en: 'Dramaturgy', hu: 'Dramaturgia' },
  dramaturgArt: { ro: 'Dramaturgie și colaborare artistică', en: 'Dramaturgy and artistic collaboration', hu: 'Dramaturg és művészeti munkatárs' },
  set: { ro: 'Scenografia', en: 'Set design', hu: 'Díszlet' },
  setCostume: { ro: 'Decor și costume', en: 'Set and costume design', hu: 'Díszlet és jelmez' },
  setVideo: { ro: 'Scenografie și video', en: 'Set design and video', hu: 'Díszlet és videó' },
  costumes: { ro: 'Costume', en: 'Costumes', hu: 'Jelmez' },
  choreography: { ro: 'Coregrafia', en: 'Choreography', hu: 'Koreográfia' },
  conceptChoreo: { ro: 'Concept și coregrafie', en: 'Concept and choreography', hu: 'Koncepció és koreográfia' },
  assistChoreo: { ro: 'Asistență coregrafie', en: 'Assistant choreographer', hu: 'Koreográfus-asszisztens' },
  musicChoreo: { ro: 'Muzica și coregrafia', en: 'Music and choreography', hu: 'Zene és koreográfia' },
  movement: { ro: 'Mișcare scenică', en: 'Stage movement', hu: 'Színpadi mozgás' },
  music: { ro: 'Muzica', en: 'Music', hu: 'Zene' },
  orchestration: { ro: 'Orchestrație', en: 'Orchestration', hu: 'Hangszerelés' },
  sound: { ro: 'Univers sonor', en: 'Sound design', hu: 'Hangterv' },
  soundOp: { ro: 'Sunet', en: 'Sound', hu: 'Hang' },
  audio: { ro: 'Producție audio', en: 'Audio production', hu: 'Audioprodukció' },
  light: { ro: 'Lumini', en: 'Lighting', hu: 'Fény' },
  lightVideo: { ro: 'Lumini și video', en: 'Lighting and video', hu: 'Fény és videó' },
  video: { ro: 'Video', en: 'Video', hu: 'Videó' },
  videoAnim: { ro: 'Video și animație', en: 'Video and animation', hu: 'Videó és animáció' },
  projections: { ro: 'Proiecții', en: 'Projections', hu: 'Vetítés' },
  graphics: { ro: 'Grafica', en: 'Graphics', hu: 'Grafika' },
  stage: { ro: 'Regia tehnică', en: 'Stage manager', hu: 'Ügyelő' },
  coproduction: { ro: 'Coproducție', en: 'Co-production', hu: 'Koprodukció' },
  showBy: { ro: 'Un spectacol de', en: 'A show by', hu: 'Az előadás alkotója' },
}
export const GENRES: Record<string, Tr> = {
  musical: { ro: 'Musical', en: 'Musical', hu: 'Musical' },
  kids: { ro: 'Musical pentru copii', en: 'Musical for children', hu: 'Gyermekmusical' },
  puppets: { ro: 'Păpuși și actori, 3–8 ani', en: 'Puppets and actors, ages 3–8', hu: 'Báb- és élő szereplős előadás, 3–8 év' },
  dance: { ro: 'Dans', en: 'Dance', hu: 'Tánc' },
  drama: { ro: 'Dramă', en: 'Drama', hu: 'Dráma' },
  comedy: { ro: 'Comedie', en: 'Comedy', hu: 'Vígjáték' },
}

const ro = {
  name: 'Teatrul „Andrei Mureșanu” Sfântu Gheorghe',
  theatre: 'Teatrul „Andrei Mureșanu”',
  city: 'Sfântu Gheorghe',
  skip: 'Sari la conținut',
  homeLink: 'Teatrul „Andrei Mureșanu” Sfântu Gheorghe, pagina de pornire',
  menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  langs: 'Limba',
  footNav: 'Meniu din subsol',
  todo: 'De completat:',
  external: '(pe alt site)',
  home: 'Acasă', about: 'Despre', aboutTam: 'Despre TAM', halls: 'Sălile', team: 'Echipa TAM', info: 'Informații de interes public',
  programme: 'Program', monthly: 'Program lunar', shows: 'Repertoriu curent', festivals: 'Festivaluri și evenimente speciale',
  archive: 'Arhivă', press: 'Presă', contact: 'Contact', tickets: 'Bilete',
  proposal: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  partners: 'Parteneri media',
  premiere: 'Premiera', durationLabel: 'Durata', noBreak: 'fără pauză', age: 'Vârsta', ageFrom: (n: number) => `de la ${n} ani`, genre: 'Gen', season: 'Stagiunea',
  cast: 'Distribuția', credits: 'Echipa artistică', aboutShow: 'Despre spectacol', video: 'Vezi video pe YouTube', source: 'Pagina oficială',
  notFound: 'Pagina nu a fost găsită', notFoundText: 'Adresa este greșită sau pagina a fost mutată.',
}
export type UI = typeof ro
export const T: Tr<UI> = {
  ro,
  en: {
    name: '“Andrei Mureșanu” Theatre, Sfântu Gheorghe',
    theatre: '“Andrei Mureșanu” Theatre',
    city: 'Sfântu Gheorghe',
    skip: 'Skip to content',
    homeLink: '“Andrei Mureșanu” Theatre Sfântu Gheorghe, home page',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
    langs: 'Language',
    footNav: 'Footer menu',
    todo: 'To be supplied:',
    external: '(on another website)',
    home: 'Home', about: 'About', aboutTam: 'About TAM', halls: 'The halls', team: 'The TAM team', info: 'Public interest information',
    programme: 'Programme', monthly: 'Monthly programme', shows: 'Current repertoire', festivals: 'Festivals and special events',
    archive: 'Archive', press: 'Press', contact: 'Contact', tickets: 'Tickets',
    proposal: 'Redesign proposal made by Alacrity. Unofficial site (Site neoficial); the official website:',
    partners: 'Media partners',
    premiere: 'Premiere', durationLabel: 'Duration', noBreak: 'no interval', age: 'Age', ageFrom: (n) => `${n} and over`, genre: 'Genre', season: 'Season',
    cast: 'Cast', credits: 'Creative team', aboutShow: 'About the performance', video: 'Watch the video on YouTube', source: 'Official page',
    notFound: 'Page not found', notFoundText: 'The address is wrong or the page has moved.',
  },
  hu: {
    name: '„Andrei Mureșanu” Színház, Sepsiszentgyörgy',
    theatre: '„Andrei Mureșanu” Színház',
    city: 'Sepsiszentgyörgy',
    skip: 'Ugrás a tartalomhoz',
    homeLink: '„Andrei Mureșanu” Színház, Sepsiszentgyörgy, főoldal',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezár', external: 'másik honlapon' },
    langs: 'Nyelv',
    footNav: 'Lábléc menü',
    todo: 'Pótlandó:',
    external: '(másik honlapon)',
    home: 'Főoldal', about: 'Rólunk', aboutTam: 'A TAM-ról', halls: 'A termek', team: 'A TAM csapata', info: 'Közérdekű információk',
    programme: 'Program', monthly: 'Havi program', shows: 'Aktuális előadások', festivals: 'Fesztiválok és különleges események',
    archive: 'Archívum', press: 'Sajtó', contact: 'Kapcsolat', tickets: 'Jegyek',
    proposal: 'Az Alacrity által készített arculati javaslat. Nem hivatalos oldal (Site neoficial); a hivatalos honlap:',
    partners: 'Médiapartnerek',
    premiere: 'Bemutató', durationLabel: 'Időtartam', noBreak: 'szünet nélkül', age: 'Korhatár', ageFrom: (n) => `${n} éves kortól`, genre: 'Műfaj', season: 'Évad',
    cast: 'Szereplők', credits: 'Alkotók', aboutShow: 'Az előadásról', video: 'Videó megtekintése a YouTube-on', source: 'Hivatalos oldal',
    notFound: 'Az oldal nem található', notFoundText: 'A cím hibás, vagy az oldal elköltözött.',
  },
}
