import type { Lang, Mark } from './types'

export const OFFICIAL = 'https://www.ceahlaupark.ro'

const ro = {
  site: 'Parcul Național Ceahlău',
  skip: 'Sari la conținut',
  nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site',
  language: 'Limba', footerNav: 'Harta site-ului', onPage: 'Pe această pagină',
  admin: 'Serviciul de Administrare a Parcului Național Ceahlău',
  address: 'Stațiunea Durău, strada Afinului nr. 9, comuna Ceahlău, județul Neamț',
  emergency: 'Urgențe pe munte',
  notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  photo: 'Foto', yes: 'Permis, cu condiții', no: 'Interzis',
  trail: 'Traseul', length: 'Lungime', time: 'Timp', timeDown: 'La coborâre', climb: 'Urcare', descent: 'Coborâre', mark: 'Marcaj', level: 'Dificultate', winter: 'Iarna',
  winterOk: 'Se poate parcurge, după ce verificați starea vremii.',
  winterNo: 'Nu este recomandată porțiunea', stops: 'Pe traseu', allTrails: 'Toate traseele', next: 'Traseul următor', previous: 'Traseul anterior',
  mapNote: 'Schemă redesenată după harta oficială a traseelor. Nu este la scară și nu înlocuiește harta de munte.',
  mapLabel: 'Schema celor opt trasee turistice', limit: 'Limita parcului', road: 'Drumul județean 155F', fullMap: 'Harta oficială a traseelor',
  from: { durau: 'Din Durău', izvor: 'Din Izvorul Muntelui', neagra: 'Din satul Neagra', bicazu: 'Din Bicazu Ardelean', legatura: 'Traseu de legătură' } as Record<string, string>,
  listen: 'Ascultați legenda', read: 'Citiți legenda', source: 'Anunțul oficial',
  kinds: { parc: 'Din parc', posturi: 'Posturi', mediu: 'Mediu' },
  sci: 'Denumire științifică', pop: 'Denumire populară', cat: 'Categorie', find: 'Căutați o plantă', none: 'Nicio plantă nu se potrivește.', found: 'plante',
}
export type Strings = typeof ro
const en: Strings = {
  site: 'Ceahlău National Park',
  skip: 'Skip to content',
  nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website',
  language: 'Language', footerNav: 'Site map', onPage: 'On this page',
  admin: 'Ceahlău National Park Administration Service',
  address: 'Durău resort, 9 Afinului Street, Ceahlău commune, Neamț County, Romania',
  emergency: 'Mountain emergencies',
  notice: 'Redesign proposal by Alacrity. Unofficial website (Site neoficial); the official website:',
  photo: 'Photo', yes: 'Allowed, with conditions', no: 'Forbidden',
  trail: 'Trail', length: 'Length', time: 'Time', timeDown: 'Going down', climb: 'Ascent', descent: 'Descent', mark: 'Waymark', level: 'Difficulty', winter: 'In winter',
  winterOk: 'Can be walked, after checking the weather.',
  winterNo: 'Not recommended between', stops: 'Along the trail', allTrails: 'All trails', next: 'Next trail', previous: 'Previous trail',
  mapNote: 'Sketch redrawn from the official trail map. It is not to scale and does not replace a mountain map.',
  mapLabel: 'Sketch of the eight hiking trails', limit: 'Park limit', road: 'County road 155F', fullMap: 'The official trail map',
  from: { durau: 'From Durău', izvor: 'From Izvorul Muntelui', neagra: 'From Neagra village', bicazu: 'From Bicazu Ardelean', legatura: 'Connecting trail' },
  listen: 'Listen to the legend', read: 'Read the legend', source: 'Official notice (in Romanian)',
  kinds: { parc: 'From the park', posturi: 'Jobs', mediu: 'Environment' },
  sci: 'Scientific name', pop: 'Romanian name', cat: 'Category', find: 'Find a plant', none: 'No plant matches.', found: 'plants',
}
const all = { ro, en }
export const t = (lang: Lang): Strings => all[lang]

const MARKS: Record<Lang, Record<string, string>> = {
  ro: { 'banda-rosu': 'bandă roșie', 'banda-albastru': 'bandă albastră', 'cruce-rosu': 'cruce roșie', 'cruce-albastru': 'cruce albastră', 'triunghi-albastru': 'triunghi albastru', 'triunghi-galben': 'triunghi galben' },
  en: { 'banda-rosu': 'red stripe', 'banda-albastru': 'blue stripe', 'cruce-rosu': 'red cross', 'cruce-albastru': 'blue cross', 'triunghi-albastru': 'blue triangle', 'triunghi-galben': 'yellow triangle' },
}
export const markName = (m: Mark, lang: Lang) => MARKS[lang][`${m.shape}-${m.color}`]!
/** 7.3 → "7,3" in Romanian, "7.3" in English; metres stay ungrouped, as on the signs. */
export const num = (n: number, lang: Lang) => n.toLocaleString(lang === 'ro' ? 'ro-RO' : 'en-GB', { useGrouping: false })
