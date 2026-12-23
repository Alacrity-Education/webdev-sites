export type Lang = 'hu' | 'ro'
/** Hungarian is the first language of the company's website, so it has the root address. */
export const LANGS: Lang[] = ['hu', 'ro']
export const HOME: Record<Lang, string> = { hu: '/', ro: '/ro' }
export const LANG_NAMES: Record<Lang, string> = { hu: 'Magyar', ro: 'Română' }

/** Short interface texts. Page texts are in content/pages/<language>/. */
export const T = {
  hu: {
    skip: 'Ugrás a tartalomhoz',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik webhelyen' },
    languages: 'Nyelv',
    homeLink: 'kezdőlap',
    external: 'másik webhelyen',
    phone: 'Telefon',
    email: 'E-mail',
    address: 'Cím',
    footerMenu: 'Oldalak',
    disclaimer: 'Az Alacrity által készített weboldal-újratervezési javaslat. Nem hivatalos webhely; a hivatalos webhely:',
    call: 'Hívás',
    write: 'E-mail írása',
    subject: 'Építkezés: ajánlatkérés',
    body: 'Név:\nTelefon:\nÜzenet:\n',
    openMap: 'A cím keresése a Google Térképen',
    form: 'Üzenőűrlap a cég webhelyén',
    enlarge: 'nagy kép megnyitása',
    prev: 'Előző',
    next: 'Következő',
    close: 'Bezárás',
    missing: 'A cég által kiegészítendő',
    notFound: 'Az oldal nem található',
    notFoundText: 'Ezen a címen nincs oldal. Válasszon az alábbiak közül.',
  },
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    languages: 'Limba',
    homeLink: 'pagina principală',
    external: 'pe alt site',
    phone: 'Telefon',
    email: 'E-mail',
    address: 'Adresa',
    footerMenu: 'Pagini',
    disclaimer: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    call: 'Sunați',
    write: 'Scrieți un e-mail',
    subject: 'Construcții: cerere de ofertă',
    body: 'Nume:\nTelefon:\nMesaj:\n',
    openMap: 'Căutați adresa în Google Maps',
    form: 'Formularul de pe site-ul firmei',
    enlarge: 'deschide fotografia mare',
    prev: 'Înapoi',
    next: 'Înainte',
    close: 'Închide',
    missing: 'De completat de firmă',
    notFound: 'Pagina nu există',
    notFoundText: 'Adresa nu duce la nicio pagină. Alegeți una dintre paginile de mai jos.',
  },
} as const
