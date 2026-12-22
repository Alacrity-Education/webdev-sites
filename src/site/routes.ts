/** The two languages and every address of the site. Romanian lives at /, Hungarian at /hu. */
export type Lang = 'ro' | 'hu'
export type Text = Record<Lang, string>

export const ROUTES = {
  home: { ro: '', hu: '' },
  service: { ro: 'service', hu: 'szerviz' },
  mechanics: { ro: 'service/mecanica-auto', hu: 'szerviz/automechanika' },
  electrics: { ro: 'service/electrica-electronica', hu: 'szerviz/autovillamossag' },
  body: { ro: 'service/tinichigerie-vopsitorie', hu: 'szerviz/badogolas-festes' },
  itp: { ro: 'service/itp', hu: 'szerviz/muszaki-vizsga' },
  tyres: { ro: 'service/roti-anvelope', hu: 'szerviz/gumiszerviz' },
  parts: { ro: 'piese-de-schimb', hu: 'alkatreszek' },
  accessories: { ro: 'accesorii', hu: 'tartozekok' },
  offroad: { ro: 'atv-moto', hu: 'atv-moto' },
  atv: { ro: 'atv-moto/atv', hu: 'atv-moto/atv' },
  utv: { ro: 'atv-moto/utv', hu: 'atv-moto/utv' },
  moto: { ro: 'atv-moto/moto', hu: 'atv-moto/moto' },
  xtv: { ro: 'atv-moto/xtv', hu: 'atv-moto/xtv' },
  gear: { ro: 'atv-moto/accesorii', hu: 'atv-moto/tartozekok' },
  credit: { ro: 'atv-moto/plata-in-rate', hu: 'atv-moto/reszletfizetes' },
  contact: { ro: 'contact', hu: 'kapcsolat' },
} as const satisfies Record<string, Text>

export type PageKey = keyof typeof ROUTES

/** `id` is the last part of the address, for one vehicle. */
export const href = (key: PageKey, lang: Lang, id?: string) =>
  `/${[lang === 'hu' ? 'hu' : '', ROUTES[key][lang], id ?? ''].filter(Boolean).join('/')}`

export const other = (lang: Lang): Lang => (lang === 'ro' ? 'hu' : 'ro')

/** pick(lang)('text românesc', 'magyar szöveg') */
export const pick = (lang: Lang) => <T,>(ro: T, hu: T): T => (lang === 'ro' ? ro : hu)

export const SITE = 'https://autosport-service.ro/'
export const OFFICIAL: Text = { ro: `${SITE}ro`, hu: `${SITE}hu` }
export const SHOP = `${SITE}service-accesorii/`

/** The day the official site was read. */
export const READ: Text = { ro: '22 decembrie 2026', hu: '2026. december 22.' }
