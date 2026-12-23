export type Lang = 'hu' | 'ro'
export const LANGS: Lang[] = ['hu', 'ro']
/** A text in both languages. */
export type Both<T = string> = Record<Lang, T>

/** Every address, so the language switch leads to the same page. */
export const PATHS = {
  home: { hu: '/', ro: '/ro' },
  fleet: { hu: '/jarmupark', ro: '/ro/parc-auto' },
  services: { hu: '/szolgaltatasok', ro: '/ro/servicii' },
  timetables: { hu: '/menetrendek', ro: '/ro/curse-regulate' },
  contact: { hu: '/elerhetoseg', ro: '/ro/contact' },
} satisfies Record<string, Both>
export type PageKey = keyof typeof PATHS
export const PAGES = Object.keys(PATHS) as PageKey[]

/** Menu labels and order of the firm's own website. */
export const MENU: Record<PageKey, Both> = {
  home: { hu: 'Rólunk', ro: 'Despre noi' },
  fleet: { hu: 'Járműpark', ro: 'Parc auto' },
  services: { hu: 'Szolgáltatások', ro: 'Servicii' },
  timetables: { hu: 'Menetrendek', ro: 'Curse regulate' },
  contact: { hu: 'Elérhetőség', ro: 'Contact' },
}

export const T = {
  hu: {
    skip: 'Ugrás a tartalomhoz',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    footerMenu: 'Oldalak',
    brand: 'Favorit Trans, kezdőlap',
    call: 'Hívás',
    write: 'E-mail írása',
    photo: 'Fotó',
    disclaimer: 'Az Alacrity által készített weboldal-újratervezési javaslat. Nem hivatalos webhely; a hivatalos webhely:',
    eu: 'Európai Unió, Románia Kormánya, Strukturális Alapok 2014–2020',
    notFound: 'Az oldal nem található',
    notFoundText: 'Ezen a címen nincs oldal. Válasszon az alábbiak közül.',
  },
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    footerMenu: 'Pagini',
    brand: 'Favorit Trans, prima pagină',
    call: 'Sunați',
    write: 'Scrieți un e-mail',
    photo: 'Foto',
    disclaimer: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    eu: 'Uniunea Europeană, Guvernul României, Instrumente Structurale 2014-2020',
    notFound: 'Pagina nu există',
    notFoundText: 'La această adresă nu este nicio pagină. Alegeți una dintre paginile de mai jos.',
  },
} as const
