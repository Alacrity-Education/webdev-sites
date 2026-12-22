import { data } from '@/data'
import type { MenuItem, MenuLink } from '@/components/SiteMenu'

/** Shapes of the JSON files in content/. */
export type Doc = { label: string; href: string; date?: string; size?: string }

export type Session = {
  name: string
  /** YYYY-MM-DD. Without them the session is shown as closed. */
  start?: string
  end?: string
  closes?: string
  allocation: number
  perProject?: number
  minPoints?: number
  timeline: string[]
  result?: string
  missing?: string
  resultDocs?: Doc[]
  docs: { heading: string; docs: Doc[] }[]
}

export type Intervention = {
  id: number
  number: number
  code: string
  slug: string
  title: string
  short: string
  who: string
  beneficiaries: string[]
  beneficiariesNote?: string
  actions: string[]
  excluded: string[]
  conditions: string[]
  max: number
  rate: string
  advance: string
  calendar: { quarter: string; session: number | null; total: number }
  sessions: Session[]
  missing?: string
  source: string
}

export type Block =
  | { type: 'text'; heading?: string; id?: string; body: string[] }
  | { type: 'docs'; heading?: string; id?: string; intro?: string; docs: Doc[] }
  | { type: 'table'; heading?: string; id?: string; head: string[]; rows: string[][]; note?: string; numeric?: number[] }
  | { type: 'note'; text: string }
  | { type: 'missing'; text: string }
  | { type: 'source'; text: string; href: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'view'; view: string }

export type PageDoc = {
  slug: string
  title: string
  lead: string
  blocks: Block[]
  meta: { title: string; description: string }
}

export type Project = { intervention: number; title: string; beneficiary: string; place: string; value: number }
export type Commune = {
  slug: string
  name: string
  town: boolean
  population: number
  area: number
  villages: string[]
  text: string
  fse: boolean
}

type Finder = { find: (q: Record<string, unknown>) => Promise<{ docs: unknown[] }>; findGlobal: (q: { slug: string }) => Promise<unknown> }
const db = data as unknown as Finder

export const getInterventions = async () =>
  ((await db.find({ collection: 'interventions', pagination: false, limit: 0, sort: 'number' })).docs as Intervention[]).sort(
    (a, b) => a.number - b.number,
  )

export const getPages = async () =>
  (await db.find({ collection: 'pages', pagination: false, limit: 0 })).docs as PageDoc[]

export const getHeader = async () => (await db.findGlobal({ slug: 'header' })) as { items: MenuItem[]; cta: MenuLink }

const items = async <T,>(slug: string) => ((await db.findGlobal({ slug })) as { items: T[] }).items
export const getProjects = () => items<Project>('projects')
export const getNews = () => items<Doc>('news')
export const getCommunes = () => items<Commune>('communes')

/** Last day the calls, reports and documents were checked against the official website. */
export const CHECKED = '2026-12-22'
export const OFFICIAL = 'https://www.galterasabrailei.ro'

export const euro = (n: number) => `${n.toLocaleString('de-DE')} euro`
