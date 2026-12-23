import type { Lang } from '@/types'

/** Words the components print themselves. Everything else is in content/. */
const ro = {
  skip: 'Sari la conținut',
  home: 'Primalact, prima pagină',
  menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  external: 'pe alt site',
  call: 'Sunați la',
  language: 'Limba',
  todo: 'De completat',
  allProducts: 'Toate produsele',
  otherProducts: 'Alte produse',
  noPhoto: 'Fotografie de primit de la firmă',
  fat: 'Grăsime',
  packs: 'Ambalaj',
  salt: 'Sare',
  ingredients: 'Ingrediente',
  energy: 'Energie, la 100 g',
  nutrition: 'Valori nutritive, la 100 g',
  toConfirm: 'de confirmat de firmă',
  price: 'Preț și disponibilitate',
  priceText:
    'Pentru preț și stoc, sunați la [0261 768 920](tel:+40261768920) sau scrieți la [office@primalact.ro](mailto:office@primalact.ro).',
  source: (url: string) =>
    `Pentru compoziția de azi, citiți eticheta. [Pagina produsului pe primalact.ro](${url})`,
}
const en: typeof ro = {
  skip: 'Skip to content',
  home: 'Primalact, home page',
  menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
  external: 'on another site',
  call: 'Call',
  language: 'Language',
  todo: 'To be supplied',
  allProducts: 'All products',
  otherProducts: 'Other products',
  noPhoto: 'Photo to come from the company',
  fat: 'Fat',
  packs: 'Pack sizes',
  salt: 'Salt',
  ingredients: 'Ingredients',
  energy: 'Energy, per 100 g',
  nutrition: 'Nutrition, per 100 g',
  toConfirm: 'to be confirmed by the company',
  price: 'Price and availability',
  priceText:
    'For prices and stock, call [+40 261 768 920](tel:+40261768920) or write to [office@primalact.ro](mailto:office@primalact.ro).',
  source: (url: string) =>
    `For today’s composition, read the label. [The product’s page on primalact.ro](${url})`,
}
export const T = { ro, en }
export const t = (lang: Lang) => T[lang]
