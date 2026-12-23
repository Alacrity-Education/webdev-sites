import type { Metadata } from 'next'

import type { MenuItem } from '@/components/SiteMenu'

export type Lang = 'ro' | 'en'
type Entry = Record<Lang, { path: string; label: string; title: string; description: string }>
const e = (path: string, label: string, title: string, description: string) => ({ path, label, title, description })

/** One table for addresses, menu labels and page titles in both languages. */
export const pages = {
  home: {
    ro: e('/', 'Acasă', 'Orion Logistics: expediții internaționale de marfă, Constanța', 'Casă de expediții din Constanța: transport maritim, fluvial, rutier, aerian și feroviar, formalități vamale, depozitare și asigurare. Telefon +40 241 66 70 27.'),
    en: e('/en', 'Home', 'Orion Logistics: international freight forwarder, Constanța', 'Freight forwarder in Constanța, Romania: sea, river, road, air and rail transport, customs formalities, storage and insurance. Phone +40 241 66 70 27.'),
  },
  about: {
    ro: e('/despre-orion-logistics', 'Despre Orion Logistics', 'Despre Orion Logistics', 'Orion Logistics, înființată în 2007 în Constanța: servicii de logistică și transport intern și internațional, din poartă în poartă.'),
    en: e('/en/about-orion-logistics', 'About Orion Logistics', 'About Orion Logistics', 'Orion Logistics, established in 2007 in Constanța: logistics and transport services, domestic and international, door to door.'),
  },
  services: {
    ro: e('/servicii', 'Toate serviciile', 'Servicii de transport', 'Transport maritim, fluvial, rutier, aerian și feroviar și servicii anexe: vamă, depozitare, inspecție, amarare și asigurare marfă.'),
    en: e('/en/services', 'All services', 'Transport services', 'Maritime, river, road, air and rail transport and related services: customs, storage, inspection, lashing and cargo insurance.'),
  },
  sea: {
    ro: e('/servicii/transport-maritim', 'Transport maritim', 'Transport maritim', 'Transport maritim containerizat (LCL, FCL) și convențional: tipuri de containere, încărcări parțiale și nave dedicate.'),
    en: e('/en/services/maritime-transport', 'Maritime transport', 'Maritime transport', 'Containerised (LCL, FCL) and conventional ocean freight: container types, part loads and dedicated ships.'),
  },
  river: {
    ro: e('/servicii/transport-fluvial', 'Transport fluvial', 'Transport fluvial', 'Transport fluvial pe Dunăre, Main și Rin, de la Constanța până la Rotterdam, cu barje descoperite, acoperite, autopropulsate și tip tanc.'),
    en: e('/en/services/river-transport', 'River transport', 'River transport', 'River transport on the Danube, Main and Rhine, from Constanța up to Rotterdam, with open, covered, self-propelled and tank barges.'),
  },
  road: {
    ro: e('/servicii/transport-rutier', 'Transport rutier', 'Transport rutier', 'Transport rutier intern și internațional, grupaj sau camion complet, mărfuri periculoase (ADR) și agabaritice cu escortă și autorizații.'),
    en: e('/en/services/road-transport', 'Road transport', 'Road transport', 'Domestic and international road transport, groupage or full truck, dangerous goods (ADR) and oversized cargo with escort and permits.'),
  },
  air: {
    ro: e('/servicii/transport-aerian', 'Transport aerian', 'Transport aerian', 'Transport aerian pentru mărfuri perisabile, urgente sau cu acces dificil, din poartă în poartă, cu formalități vamale și asigurare.'),
    en: e('/en/services/air-transport', 'Air transport', 'Air transport', 'Air transport for perishable, urgent or hard to reach deliveries, door to door, with customs formalities and insurance.'),
  },
  rail: {
    ro: e('/servicii/transport-feroviar', 'Transport feroviar', 'Transport feroviar', 'Transport feroviar național și internațional în vagoane izolate, grupuri de vagoane sau trenuri complete, până la 50 de tone pe vagon.'),
    en: e('/en/services/rail-transport', 'Rail transport', 'Rail transport', 'Domestic and international rail transport in single railcars, groups of railcars or full trains, up to 50 tonnes per railcar.'),
  },
  related: {
    ro: e('/servicii/servicii-anexe-transportului', 'Servicii anexe transportului', 'Servicii anexe transportului', 'Formalități vamale, inspecție, asigurare, depozitare, amarare, operațiuni în zona liberă și manipulare de mărfuri agabaritice.'),
    en: e('/en/services/related-services', 'Related transport services', 'Related transport services', 'Customs formalities, survey, insurance, storage, lashing, free zone operations and handling of oversized cargo.'),
  },
  dictionary: {
    ro: e('/dictionar', 'Dicționar transport', 'Dicționar transport', 'Clasele IMO de mărfuri periculoase și condițiile de livrare Incoterms 2010, explicate pe scurt.'),
    en: e('/en/dictionary', 'Transport dictionary', 'Transport dictionary', 'The IMO classes of dangerous goods and the Incoterms 2010 delivery terms, briefly explained.'),
  },
  imo: {
    ro: e('/dictionar/clasele-imo', 'Clasele IMO', 'Clasele IMO', 'Cele nouă clase IMO de mărfuri periculoase, cu subdiviziunile și descrierea lor.'),
    en: e('/en/dictionary/imo-classes', 'IMO classes', 'IMO classes', 'The nine IMO classes of dangerous goods, with their divisions and descriptions.'),
  },
  incoterms: {
    ro: e('/dictionar/incoterms-2010', 'Incoterms 2010', 'Incoterms 2010', 'Condițiile de livrare Incoterms 2010: EXW, FCA, CPT, CIP, DAT, DAP, DDP, FAS, FOB, CFR și CIF. Cine plătește transportul, asigurarea și vama.'),
    en: e('/en/dictionary/incoterms-2010', 'Incoterms 2010', 'Incoterms 2010', 'The Incoterms 2010 delivery terms: EXW, FCA, CPT, CIP, DAT, DAP, DDP, FAS, FOB, CFR and CIF. Who pays for carriage, insurance and customs.'),
  },
  contact: {
    ro: e('/contact', 'Contact', 'Contact', 'Orion Logistics, Str. Primăverii nr. 6, bl. St6, Constanța. Telefon +40 241 66 70 27, mobil +40 722 45 96 97, sales@orionlogistics.ro.'),
    en: e('/en/contact', 'Contact', 'Contact', 'Orion Logistics, Str. Primăverii 6, building St6, Constanța. Phone +40 241 66 70 27, mobile +40 722 45 96 97, sales@orionlogistics.ro.'),
  },
} satisfies Record<string, Entry>
export type PageId = keyof typeof pages

export const tr = <T,>(l: Lang, ro: T, en: T): T => (l === 'ro' ? ro : en)
export const url = (id: PageId, l: Lang) => pages[id][l].path
export const label = (id: PageId, l: Lang) => pages[id][l].label
const link = (id: PageId, l: Lang) => ({ label: label(id, l), href: url(id, l) })

export const servicePages = ['services', 'sea', 'river', 'road', 'air', 'rail', 'related'] as const
export const dictionaryPages = ['dictionary', 'imo', 'incoterms'] as const

/** The five items of the original menu; the pages behind its two hubs open as dropdowns. */
export const menu = (l: Lang): MenuItem[] => [
  link('home', l),
  link('about', l),
  { label: tr(l, 'Servicii', 'Services'), children: servicePages.map((id) => link(id, l)) },
  { label: tr(l, 'Dicționar', 'Dictionary'), children: dictionaryPages.map((id) => link(id, l)) },
  link('contact', l),
]

export const meta = (id: PageId, l: Lang): Metadata => ({
  title: id === 'home' ? { absolute: pages[id][l].title } : pages[id][l].title,
  description: pages[id][l].description,
  alternates: { canonical: url(id, l), languages: { ro: url(id, 'ro'), en: url(id, 'en') } },
})
