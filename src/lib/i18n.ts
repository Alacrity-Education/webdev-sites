import type { MenuItem } from '@/components/SiteMenu'

export type Lang = 'ro' | 'hu' | 'en'
export type Page = 'home' | 'intro' | 'order' | 'contact' | 'team' | 'fleet' | 'law' | 'links'
export const LANGS: Lang[] = ['ro', 'hu', 'en']
export const LANG_NAME: Record<Lang, string> = { ro: 'Română', hu: 'Magyar', en: 'English' }

/** Every address of the site. The English original has no legislation page. */
export const PATHS: Record<Lang, Partial<Record<Page, string>>> = {
  ro: { home: '/', intro: '/introducere', order: '/comanda', contact: '/contact', team: '/echipa', fleet: '/parc-auto', law: '/legislatie', links: '/util' },
  hu: { home: '/hu', intro: '/hu/bevezeto', order: '/hu/fuvarrendeles', contact: '/hu/kontakt', team: '/hu/csapat', links: '/hu/hasznos', fleet: '/hu/autopark', law: '/hu/torvenyek' },
  en: { home: '/en', intro: '/en/presentation', order: '/en/order', contact: '/en/contact', team: '/en/team', fleet: '/en/trucks', links: '/en/links' },
}
export const path = (lang: Lang, page: Page) => PATHS[lang][page] ?? PATHS[lang].links!

export const LABELS: Record<Lang, Record<Page, string>> = {
  ro: { home: 'Acasă', intro: 'Introducere', order: 'Comandă', contact: 'Contact', team: 'Echipă', fleet: 'Parc auto', law: 'Legislație', links: 'Util' },
  hu: { home: 'Kezdőlap', intro: 'Bevezető', order: 'Fuvarrendelés', contact: 'Kontakt', team: 'Csapat', fleet: 'Autópark', law: 'Törvények', links: 'Hasznos' },
  en: { home: 'Home', intro: 'Presentation', order: 'Order', contact: 'Contact', team: 'Team', fleet: 'Trucks', law: 'Legislation', links: 'Links' },
}

/** Items in the order of the company's own menu, which differs between the languages. */
export const menu = (lang: Lang): MenuItem[] =>
  (Object.entries(PATHS[lang]) as [Page, string][]).filter(([p]) => p !== 'home').map(([p, href]) => ({ label: LABELS[lang][p], href }))

export const slugs = (lang: Lang) =>
  (Object.entries(PATHS[lang]) as [Page, string][]).filter(([p]) => p !== 'home').map(([p, href]) => ({ page: p, slug: href.split('/').at(-1)! }))

const LOCALE: Record<Lang, string> = { ro: 'ro-RO', hu: 'hu-HU', en: 'en-GB' }
export const num = (lang: Lang, n: number, digits = 0) =>
  n.toLocaleString(LOCALE[lang], { minimumFractionDigits: digits, maximumFractionDigits: Math.max(digits, 1), useGrouping: 'always' as never })
    .replace(/\s/g, ' ')
export const metres = (lang: Lang, n: number) =>
  n.toLocaleString(LOCALE[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 })
