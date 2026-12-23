export type Lang = 'ro' | 'en'

/** Words of the interface. Page text is in content/. */
export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'Laborex 2000, prima pagină',
    other: { short: 'EN', name: 'English version', lang: 'en' },
    pages: 'Pagini',
    email: 'E-mail',
    map: 'Căutați adresa pe hartă',
    missing: 'De completat:',
    product: 'Produs',
    yes: 'da',
    no: 'nu',
    call: 'Sunați la',
    quote: 'Cereți o ofertă prin e-mail',
    quoteSubject: 'Cerere de ofertă',
    quoteBody: 'Firma:\nPersoana de contact și telefonul:\n\nProdusul:\nAnalizele sau încercările dorite:\nNumărul de produse sau de mostre:\nLocul de unde se preiau mostrele:\n',
    nr: 'Nr.',
    parameter: 'Parametru',
    method: 'Metoda de analiză',
    pdf: 'Deschideți documentul',
  },
  en: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    home: 'Laborex 2000, home page',
    other: { short: 'RO', name: 'Versiunea în română', lang: 'ro' },
    pages: 'Pages',
    email: 'E-mail',
    map: 'Search for the address on a map',
    missing: 'To be completed:',
    product: 'Product',
    yes: 'yes',
    no: 'no',
    call: 'Call',
    quote: 'Ask for a quote by e-mail',
    quoteSubject: 'Request for a quote',
    quoteBody: 'Company:\nContact person and phone number:\n\nProduct:\nAnalyses or tests needed:\nNumber of products or samples:\nWhere the samples are collected:\n',
    nr: 'No.',
    parameter: 'Parameter',
    method: 'Method of analysis',
    pdf: 'Open the document (in Romanian)',
  },
} as const

/** The address behind every "ask for a quote" button: an e-mail with the questions already written. */
export const quote = (lang: Lang, email: string) =>
  `mailto:${email}?subject=${encodeURIComponent(T[lang].quoteSubject)}&body=${encodeURIComponent(T[lang].quoteBody)}`
