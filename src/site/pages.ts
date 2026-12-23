import type { Metadata } from 'next'

import type { MenuItem } from '@/components/SiteMenu'

export type Lang = 'ro' | 'en'
type Entry = Record<Lang, { path: string; label: string; title: string; description: string }>

/** One table for addresses, menu labels and page titles in both languages. */
export const pages = {
  home: {
    ro: { path: '/', label: 'Acasă', title: 'Romcargo Maritim: terminal Ro-Ro pentru vehicule, portul Constanța', description: 'Operator portuar în portul Constanța Sud-Agigea, Dana PL6: încărcare și descărcare de nave Ro-Ro, recepție, inspecție și stocare de vehicule, trenuri și camioane.' },
    en: { path: '/en', label: 'Home', title: 'Romcargo Maritim: Ro-Ro vehicle terminal, Constanța port', description: 'Port operator in Constanța Sud-Agigea, berth PL6: loading and unloading of Ro-Ro ships, vehicle reception, inspection and storage, trains and trucks.' },
  },
  about: {
    ro: { path: '/despre', label: 'Despre', title: 'Despre companie', description: 'Romcargo Maritim, operator portuar înființat în 2006: scurt istoric, primele vehicule în ianuarie 2008 și fotografii din terminal.' },
    en: { path: '/en/about', label: 'About', title: 'Company profile', description: 'Romcargo Maritim, port operator founded in 2006: brief history, first vehicles in January 2008 and photographs of the terminal.' },
  },
  terminal: {
    ro: { path: '/facilitati-portuare', label: 'Facilități portuare', title: 'Facilități portuare', description: 'Dana PL6: 71.000 m², cheu de 200 m, pescaj maxim 6,5 m. Dana 120 pentru nave cu pescaj mai mare. Stocare pe 105.000 m², acces rutier și feroviar.' },
    en: { path: '/en/port-facilities', label: 'Port facilities', title: 'Port facilities', description: 'Berth PL6: 71,000 m², 200 m quay, maximum draft 6.5 m. Berth 120 for ships with a deeper draft. 105,000 m² of storage, road and rail access.' },
  },
  services: {
    ro: { path: '/servicii', label: 'Servicii', title: 'Servicii', description: 'Încărcare și descărcare de nave Ro-Ro și trenuri, recepție, inspecție, stocare și manipulare de autovehicule, gestiunea stocurilor și rapoarte.' },
    en: { path: '/en/services', label: 'Services', title: 'Services', description: 'Loading and unloading of Ro-Ro ships and trains, vehicle reception, inspection, storage and handling, stock management and reports.' },
  },
  maps: {
    ro: { path: '/harti-si-planuri', label: 'Hărți și planuri', title: 'Hărți și planuri', description: 'Cum ajungeți la terminalul Romcargo Maritim: Dana PL6, la 200 m de Poarta 10 a portului Constanța Sud-Agigea. Hartă de acces și planul portului.' },
    en: { path: '/en/maps-and-plans', label: 'Maps & plans', title: 'Maps and plans', description: 'How to reach the Romcargo Maritim terminal: berth PL6, 200 m from Gate 10 of Constanța Sud-Agigea port. Access map and port plan.' },
  },
  certificates: {
    ro: { path: '/certificate', label: 'Certificate', title: 'Certificate', description: 'Certificatele ISO 9001:2015 și ISO 14001:2015 emise de LRQA pentru Romcargo Maritim, cu perioada de valabilitate.' },
    en: { path: '/en/certificates', label: 'Certificates', title: 'Certificates', description: 'The ISO 9001:2015 and ISO 14001:2015 certificates issued by LRQA to Romcargo Maritim, with their period of validity.' },
  },
  news: {
    ro: { path: '/stiri', label: 'Știri', title: 'Știri', description: 'Știri Romcargo Maritim din 2013: 6.000 de vehicule încărcate în portul Constanța pentru Algeria, pe nava „A Ladybug”.' },
    en: { path: '/en/news', label: 'News', title: 'News', description: 'Romcargo Maritim news from 2013: 6,000 vehicles loaded in Constanța port for Algeria on the vessel “A Ladybug”.' },
  },
  contact: {
    ro: { path: '/contact', label: 'Contact', title: 'Contact', description: 'Romcargo Maritim, Port Constanța, Sector Sud, Dana PL6. Telefon +40 31 6200 600 și +40 241 602 121, office@romcargomaritim.ro.' },
    en: { path: '/en/contact', label: 'Contact', title: 'Contact', description: 'Romcargo Maritim, Constanța port, Southern Sector, berth PL6. Phone +40 31 6200 600 and +40 241 602 121, office@romcargomaritim.ro.' },
  },
} satisfies Record<string, Entry>
export type PageId = keyof typeof pages

export const url = (id: PageId, l: Lang) => pages[id][l].path
export const menu = (l: Lang): MenuItem[] =>
  (Object.keys(pages) as PageId[]).filter((id) => id !== 'home').map((id) => ({ label: pages[id][l].label, href: url(id, l) }))

/** The footer also lists the two items of the original menu that are sections here. */
export const footerMenu = (l: Lang) => {
  const ro = l === 'ro'
  const all = menu(l).map((m) => ({ label: m.label, href: m.href ?? '/' }))
  all.splice(2, 0, { label: 'Ferryboat', href: `${url('services', l)}#ferryboat` })
  all.splice(4, 0, ro ? { label: 'Plan de dezvoltare', href: `${url('terminal', l)}#plan-de-dezvoltare` } : { label: 'Future development', href: `${url('terminal', l)}#future-development` })
  return all
}

export const meta = (id: PageId, l: Lang): Metadata => ({
  title: id === 'home' ? { absolute: pages[id][l].title } : pages[id][l].title,
  description: pages[id][l].description,
  alternates: { canonical: url(id, l), languages: { ro: url(id, 'ro'), en: url(id, 'en') } },
})
