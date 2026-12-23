export type Lang = 'ro' | 'de'

/** Words of the interface. Page text is in content/. */
export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'NL-Leasing, prima pagină',
    other: { short: 'DE', name: 'Deutsche Version', lang: 'de' },
    contact: 'Contact',
    pages: 'Pagini',
    phone: 'Telefon',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Adresă',
    map: 'Căutați adresa pe hartă',
    register: 'Registrul Comerțului',
    taxId: 'CUI',
    missing: 'De completat:',
  },
  de: {
    skip: 'Zum Inhalt springen',
    menu: { nav: 'Hauptmenü', open: 'Menü', close: 'Schließen', external: 'auf einer anderen Website' },
    home: 'NL-Leasing, Startseite',
    other: { short: 'RO', name: 'Versiunea în română', lang: 'ro' },
    contact: 'Kontakt',
    pages: 'Seiten',
    phone: 'Telefon',
    fax: 'Fax',
    email: 'E-Mail',
    address: 'Adresse',
    map: 'Adresse auf der Karte suchen',
    register: 'Handelsregister',
    taxId: 'Steuernummer (CUI)',
    missing: 'Noch zu ergänzen:',
  },
} as const
