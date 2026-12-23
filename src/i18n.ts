export type Lang = 'ro' | 'de'

const ro = {
  skip: 'Sari la conținut',
  menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  home: 'Meridian Metal, prima pagină',
  other: { short: 'DE', name: 'Deutsche Version', lang: 'de' as Lang },
  external: ' (pe alt site)',
  missing: 'De completat:',
  call: 'Sunați la',
  phone: 'Telefon',
  fax: 'Fax',
  email: 'E-mail',
  address: 'Adresă',
  map: 'Vedeți locul pe hartă',
  pages: 'Pagini',
  products: 'Produse',
  categories: 'Categorii',
  all: 'Toate produsele',
  table14: 'Tabel cianoacrilați',
  writeMail: 'Scrieți un e-mail',
  confirm: 'Sunați înainte de comandă pentru stoc, preț și date tehnice.',
  temperature: 'Confirmați temperatura din fișa tehnică sau la telefon înainte de utilizare.',
  table: { code: 'Cod articol', pack: 'Ambalaj', pieces: 'Buc/\u200bcutie' },
  filter: 'Căutați în această categorie',
  none: 'Niciun produs nu se potrivește. Încercați alt cuvânt sau sunați-ne.',
  search: 'Căutați după nume, cod sau întrebuințare',
  example: 'de exemplu: LOS 120, inox, frână',
  first: 'Primele {n} din {all}. Adăugați un cuvânt pentru mai puține rezultate.',
  failed: 'Căutarea nu s-a încărcat. Alegeți o categorie sau sunați-ne.',
  list: {
    title: 'Lista pentru ofertă',
    one: 'un articol',
    many: '{n} articole',
    send: 'Trimiteți pe e-mail',
    copy: 'Copiați',
    empty: 'Goliți',
    copied: 'Lista a fost copiată.',
    paste: 'Lista a fost copiată. Lipiți-o în e-mail.',
    notCopied: 'Lista nu a putut fi copiată.',
    here: '[Lipiți aici lista de produse]',
    subject: 'Cerere de ofertă',
    hello: 'Bună ziua,',
    ask: 'Vă rog să îmi faceți o ofertă pentru:',
    quantity: 'cantitate: ',
    myPhone: 'Telefonul meu: ',
  },
  chart: { title: 'Alegeți după temperatură', from: 'fără limită de jos publicată' },
  notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: ',
}

const de: typeof ro = {
  skip: 'Zum Inhalt springen',
  menu: { nav: 'Hauptmenü', open: 'Menü', close: 'Schließen', external: 'auf einer anderen Website' },
  home: 'Meridian Metal, Startseite',
  other: { short: 'RO', name: 'Versiunea în română', lang: 'ro' },
  external: ' (auf einer anderen Website)',
  missing: 'Noch zu ergänzen:',
  call: 'Rufen Sie an:',
  phone: 'Telefon',
  fax: 'Fax',
  email: 'E-Mail',
  address: 'Adresse',
  map: 'Ort auf der Karte ansehen',
  pages: 'Seiten',
  products: 'Produkte',
  categories: 'Kategorien',
  all: 'Alle Produkte',
  table14: 'Tabelle Cyanacrylate',
  writeMail: 'E-Mail schreiben',
  confirm: 'Bitte vor der Bestellung anrufen: Verfügbarkeit, Preis und technische Daten.',
  temperature: 'Temperatur vor der Anwendung anhand des Datenblatts oder telefonisch bestätigen lassen.',
  table: { code: 'Artikel-Nr.', pack: 'Gebinde', pieces: 'VE' },
  filter: 'In dieser Kategorie suchen',
  none: 'Kein Produkt gefunden. Versuchen Sie ein anderes Wort oder rufen Sie uns an.',
  search: 'Suche nach Name, Artikel-Nr. oder Anwendung',
  example: 'zum Beispiel: LOS 120, Edelstahl, Bremse',
  first: 'Die ersten {n} von {all}. Ein weiteres Wort grenzt die Suche ein.',
  failed: 'Die Suche wurde nicht geladen. Wählen Sie eine Kategorie oder rufen Sie uns an.',
  list: {
    title: 'Anfrageliste',
    one: '1 Artikel',
    many: '{n} Artikel',
    send: 'Per E-Mail senden',
    copy: 'Kopieren',
    empty: 'Leeren',
    copied: 'Die Liste wurde kopiert.',
    paste: 'Die Liste wurde kopiert. Fügen Sie sie in die E-Mail ein.',
    notCopied: 'Die Liste konnte nicht kopiert werden.',
    here: '[Produktliste hier einfügen]',
    subject: 'Anfrage',
    hello: 'Guten Tag,',
    ask: 'bitte senden Sie mir ein Angebot für:',
    quantity: 'Menge: ',
    myPhone: 'Meine Telefonnummer: ',
  },
  chart: { title: 'Nach Temperatur wählen', from: 'ohne veröffentlichte Untergrenze' },
  notice: 'Redesign-Vorschlag von Alacrity. Inoffizielle Website; offizielle Website: ',
}

export const T = { ro, de }

/** "un produs", "9 produse", "107 produse", "351 de produse". */
export const countOf = (n: number, lang: Lang) =>
  lang === 'de' ? `${n} ${n === 1 ? 'Produkt' : 'Produkte'}` : n === 1 ? 'un produs' : `${n}${n % 100 === 0 || n % 100 >= 20 ? ' de' : ''} produse`

/** Text for comparing: no diacritics, no capitals, plain spaces. */
export const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss').replace(/\s+/g, ' ').toLowerCase()

/** Whether a product states a temperature: the request to confirm it then stands right below. */
export const hasTemperature = (p: { text: string; specs: [string, string][] }) => [p.text, ...p.specs.map((s) => s[1])].some((s) => s.includes('°C'))

/** The words of a search. Longer words lose their last vowel, so "frână" also finds "frâne" and "Bremse" finds "Bremsen". */
export const terms = (s: string) =>
  plain(s)
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((w) => (/^[a-z]{5,}$/.test(w) ? w.replace(/[aeiu]$/, '') : w))
