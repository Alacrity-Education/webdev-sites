import type { Lang, PageKey } from './routes'

const strings = {
  ro: {
    site: 'Ansamblul Artistic Profesionist „Mureșul”',
    short: 'Ansamblul „Mureșul”',
    skip: 'Direct la conținut', mainNav: 'Meniu principal', footerNav: 'Harta site-ului', menu: 'Meniu', close: 'Închide',
    language: 'Limba', external: '(pe alt site)', externalShort: 'pe alt site',
    nav: {
      home: 'Prima pagină', history: 'Istorie', team: 'Echipa', choreographers: 'Coregrafi', association: 'Asociația Pro Folk Dance',
      shows: 'Repertoriu', programme: 'Program', festivals: 'Festivaluri', tickets: 'Bilete', news: 'Știri', press: 'Revista presei',
      gallery: 'Foto', video: 'Video', contact: 'Date de contact',
    } satisfies Record<PageKey, string>,
  },
  hu: {
    site: 'Maros Művészegyüttes',
    short: 'Maros Művészegyüttes',
    skip: 'Ugrás a tartalomhoz', mainNav: 'Főmenü', footerNav: 'Oldaltérkép', menu: 'Menü', close: 'Bezárás',
    language: 'Nyelv', external: '(másik honlapon)', externalShort: 'másik honlapon',
    nav: {
      home: 'Nyitóoldal', history: 'Történelem', team: 'Társulat', choreographers: 'Koreográfusaink', association: 'Pro Folk Dance Egyesület',
      shows: 'Műsoraink', programme: 'Program', festivals: 'Fesztiválok', tickets: 'Jegyek', news: 'Hírek', press: 'Sajtó',
      gallery: 'Fotók', video: 'Videók', contact: 'Elérhetőségek',
    } satisfies Record<PageKey, string>,
  },
}
export const t = (lang: Lang) => strings[lang]
