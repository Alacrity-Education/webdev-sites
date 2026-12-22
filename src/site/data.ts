import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { data } from '@/data'

/** Tot ce citesc paginile din content/. Doar pe server. */
export type Img = {
  id: number
  url: string
  width: number
  height: number
  alt: string
  focus?: string
  /** Varianta mică, 510 × 382, pentru carduri. */
  thumb?: string
  srcset?: string
}
export type Zone = 'chioar' | 'codru' | 'lapus' | 'maramures-istoric'
export type Monument = {
  id: number
  slug: string
  name: string
  date: string
  zone: Zone
  kind: 'biserica' | 'casa' | 'anexa' | 'poarta' | 'alte'
  text: string[]
  image?: Img
  tour?: string
  story?: string
  /** Contradicție din fișa oficială, de lămurit de muzeu. */
  note?: string
  source: string
}
export type Event = { id: number; start: string; end?: string; hours?: string; title: string; place: string; text: string; url: string }
export type Article = { id: number; group: 'povesti' | 'obiecte' | 'expozitii'; title: string; date: string; text: string; url: string; image?: Img }
export type Fee = { label: string; note?: string; price: string }
export type Season = { months: string; hours: [string, string]; last: string }
export type Visit = {
  days: string
  summer: Season
  winter: Season
  feesYear: string
  fees: Fee[]
  single: Fee[]
  pass: Fee[]
  other: Fee[]
  free: string[]
}
export type Doc = { label: string; url: string; date?: string }
export type Documents = Record<'news' | 'org' | 'management' | 'laws' | 'jobs', Doc[]>
export type Book = { title: string; note: string; url: string; image: Img }
export type Publications = { annual: Book[]; catalogues: Book[] }
export type Tour = { title: string; note: string; url: string; image: Img }
export type Multimedia = { photos: Img[]; albums: Doc[]; videos: { title: string; id: string }[] }

/** Zonele etnografice, în ordinea filtrelor de pe site-ul oficial. */
export const ZONES: Record<Zone, string> = {
  chioar: 'Chioar',
  codru: 'Codru',
  lapus: 'Lăpuș',
  'maramures-istoric': 'Maramureș Istoric',
}

/** Câmpuri care nu sunt text de afișat. Datele evenimentelor și articolelor sunt AAAA-LL-ZZ. */
const RAW = new Set(['slug', 'zone', 'kind', 'group', 'start', 'end', 'date', 'id', 'srcset'])
/** Ține pe același rând „într-o”, „nr. 4”, „6 metri”, „12 lei” și „3–4”. */
const glue = <T,>(v: T): T => {
  if (typeof v === 'string')
    return (/^(https?:|\/)/.test(v)
      ? v
      : v
          .replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060')
          .replace(/(?<!\p{L})([Nn]r|[Ss]tr|[Dd]r|vol)\. (?=[\p{L}\d])/gu, '$1.\u00a0')
          .replace(/(\d) (?=(m|cm|lei|metri|hectare|km)(?!\p{L}))/gu, '$1\u00a0')
          .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')) as T
  if (Array.isArray(v)) return v.map(glue) as T
  if (v && typeof v === 'object')
    return Object.fromEntries(
      Object.entries(v).map(([k, x]) => [k, RAW.has(k) ? x : glue(x)]),
    ) as T
  return v
}

const all = async <T,>(collection: string, sort = 'order') =>
  glue((await data.find({ collection, limit: 0, sort })).docs as unknown as T[])
const global = async <T,>(slug: string) => glue((await data.findGlobal({ slug })) as T)

export const getMonuments = () => all<Monument>('monuments')
export const getEvents = () => all<Event>('events', '-start')
export const getArticles = async (group: Article['group']) => (await all<Article>('articles')).filter((a) => a.group === group)
export const getVisit = () => global<Visit>('visit')
export const getDocuments = () => global<Documents>('documents')
export const getOlderObjects = async () => (await global<{ items: Doc[] }>('older-objects')).items
export const getPublications = () => global<Publications>('publications')
export const getTours = async () => (await global<{ items: Tour[] }>('tours')).items
export const getMultimedia = () => global<Multimedia>('multimedia')
export const getMenu = () => global<{ items: MenuItem[]; cta: MenuLink }>('header')
export const getPhoto = async (id: number) => glue((await data.findByID({ collection: 'media', id })) as Img)
