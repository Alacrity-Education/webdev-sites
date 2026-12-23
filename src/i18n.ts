/** Languages, addresses and the short texts of the interface. Page texts are in content/pages. */
export const LANGS = ['ro', 'en', 'fr'] as const
export type Lang = (typeof LANGS)[number]

/** One table of addresses, so the language switch always leads to the same page. */
export const SLUGS = {
  home: { ro: '', en: '', fr: '' },
  about: { ro: 'despre-noi', en: 'about-us', fr: 'a-propos' },
  enduro: { ro: 'enduro', en: 'enduro', fr: 'enduro' },
  atv: { ro: 'atv', en: 'atv', fr: 'atv' },
  snowmobile: { ro: 'snowmobile', en: 'snowmobile', fr: 'snowmobile' },
  gallery: { ro: 'galerie', en: 'gallery', fr: 'galerie' },
  contact: { ro: 'contact', en: 'contact', fr: 'contact' },
} satisfies Record<string, Record<Lang, string>>
export type Key = keyof typeof SLUGS

export const href = (lang: Lang, key: Key) => {
  const slug = SLUGS[key][lang]
  const base = lang === 'ro' ? '' : `/${lang}`
  return slug ? `${base}/${slug}` : base || '/'
}

/** Which page an address is, in any language. Unknown addresses count as the home page. */
export const keyOf = (path: string): Key => {
  const slug = path.replace(/^\/(en|fr)(?=\/|$)/, '').replace(/^\/|\/$/g, '')
  return (Object.keys(SLUGS) as Key[]).find((k) => LANGS.some((l) => SLUGS[k][l] === slug)) ?? 'home'
}

export const LANG_NAMES: Record<Lang, string> = { ro: 'Română', en: 'English', fr: 'Français' }

export const UI = {
  ro: {
    locale: 'ro_RO',
    skip: 'Sari la conținut',
    home: 'Motoland Romania, prima pagină',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    languages: 'Limba',
    call: 'Sună la',
    address: 'Sediu',
    phone: 'Telefon',
    email: 'E-mail',
    hours: 'Program',
    hoursText: 'nu este publicat; sună înainte să vii',
    mailUs: 'Scrie un e-mail',
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    enlarge: 'Mărește fotografia:',
    enlarged: 'Fotografie mărită',
    prev: 'Înapoi',
    next: 'Înainte',
    of: 'din',
    drawing: 'Desen. Aici vine o fotografie de la un tur cu snowmobilul, de la Motoland.',
    notFound: 'Pagina nu a fost găsită',
    notFoundText: 'Adresa nu există sau a fost schimbată. Folosește meniul ori mergi la una dintre paginile de mai jos.',
  },
  en: {
    locale: 'en_GB',
    skip: 'Skip to content',
    home: 'Motoland Romania, home page',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
    languages: 'Language',
    call: 'Call',
    address: 'Address',
    phone: 'Phone',
    email: 'E-mail',
    hours: 'Opening hours',
    hoursText: 'not published; please call before you come',
    mailUs: 'Send an e-mail',
    notice: 'Redesign proposal by Alacrity. Unofficial website; the official website:',
    enlarge: 'Enlarge the photo:',
    enlarged: 'Enlarged photo',
    prev: 'Previous',
    next: 'Next',
    of: 'of',
    drawing: 'Drawing. A photo from a snowmobile tour, supplied by Motoland, goes here.',
    notFound: 'Page not found',
    notFoundText: 'This address does not exist or has changed.',
  },
  fr: {
    locale: 'fr_FR',
    skip: 'Aller au contenu',
    home: 'Motoland Romania, page d’accueil',
    menu: { nav: 'Menu principal', open: 'Menu', close: 'Fermer', external: 'sur un autre site' },
    languages: 'Langue',
    call: 'Appeler le',
    address: 'Adresse',
    phone: 'Téléphone',
    email: 'E-mail',
    hours: 'Horaires',
    hoursText: 'non publiés ; appelez avant de venir',
    mailUs: 'Envoyer un e-mail',
    notice: 'Proposition de refonte réalisée par Alacrity. Site non officiel ; site officiel :',
    enlarge: 'Agrandir la photo :',
    enlarged: 'Photo agrandie',
    prev: 'Précédente',
    next: 'Suivante',
    of: 'sur',
    drawing: 'Dessin. Une photo d’une sortie en motoneige, fournie par Motoland, viendra ici.',
    notFound: 'Page introuvable',
    notFoundText: 'Cette adresse n’existe pas ou a changé.',
  },
} satisfies Record<Lang, unknown>
