import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { data } from '@/data'

import type { DayHours } from './dates'

/** Tot ce citesc paginile din content/. Doar pe server. */
export type Img = {
  id: number
  url: string
  width: number
  height: number
  alt: string
  focus?: string
  variants?: { url: string; width: number }[]
}
export type Step = { when: string; title?: string; text: string; href?: string }
export type Section = {
  id: string
  title: string
  /** Titlu de grup în cuprinsul paginii, pus înaintea primei secțiuni din grup. */
  group?: string
  body?: string[]
  image?: Img
  caption?: string
  /** Repere pe o linie a timpului. */
  steps?: Step[]
  /** Pași sau enumerări numerotate. */
  ordered?: string[]
  list?: string[]
  /** Paragrafe afișate după liste. */
  after?: string[]
  /** Unde paginile oficiale dau cifre diferite. */
  note?: string
  quotes?: { who: string; about: string; text: string }[]
  poem?: string[][]
  portraits?: Img[]
  person?: { when?: string }
}
export type Article = {
  id: number
  slug: string
  kind: 'article'
  order: string
  title: string
  lead: string
  banner?: Img
  /** Trimiterea din cardurile altor pagini. */
  sections: Section[]
  /** Numai cuprins lateral pe grupuri, fără toate titlurile. */
  meta: { title: string; description: string }
}
export type Program = {
  season: { from: string; to: string }
  week: DayHours[]
  special: { title: string; periods: { from: string; to: string; hours: DayHours }[] }
  year: number
  adult: number
  includes: string[]
  fees: { title: string; rows: { label: string; note?: string; price: string }[] }[]
  free: string[]
  safety: string[]
  missing: string[]
}
export type Post = {
  id: number
  slug: string
  title: string
  date: string
  start: string
  end: string
  lead: string
  image: Img
  body: string[]
  days: { title: string; rows: { time: string; text: string }[] }[]
  note: string
}
export type Gallery = { photos: Img[]; video: { id: string; title: string; author: string; poster: Img } }

const RAW = ['slug', 'id', 'href', 'kind', 'order', 'mimeType', 'focus', 'from', 'to', 'date', 'start', 'end', 'week', 'hours']
/** Ține pe același rând „într-o”, „nr. 4”, „55 lei”, „1457–1482”, „nr. 2 m”. */
const glue = <T,>(v: T): T => {
  if (typeof v === 'string')
    return (/^(https?:|\/)/.test(v)
      ? v
      : v
          .replace(/(?<!Castelului )(\d)\s?[-–]\s?(?=\d)/g, '$1⁠–⁠')
          .replace(/(?<=\b[XVI]+)-(?=[XVI]+\b)/g, '\u2060–\u2060')
          .replace(/(\p{L})-(?=\p{L})/gu, '$1-⁠')
          .replace(/(?<!\p{L})(\p{Lu}|nr|dr|arh|cca|DN|DE|sec)(\.?) (?=\d|\p{Lu}\p{Ll})/gu, (m, a, b) => (b || /^(DN|DE|cca)$/.test(a) ? `${a}${b} ` : m))
          .replace(/(\d) (?=(m|km|lei|ani)(?!\p{L}))/gu, '$1 ')) as T
  if (Array.isArray(v)) return v.map(glue) as T
  if (v && typeof v === 'object')
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, RAW.includes(k) ? x : glue(x)])) as T
  return v
}

const global = async <T,>(slug: string) => glue((await data.findGlobal({ slug })) as T)

export const getArticles = async () =>
  glue(
    (await data.find({ collection: 'pages', where: { kind: { equals: 'article' } }, limit: 0, sort: 'order' }))
      .docs as unknown as Article[],
  )
export const getProgram = () => global<Program>('program')
export const getGallery = () => global<Gallery>('gallery')
export const getPosts = async () =>
  glue((await data.find({ collection: 'news', limit: 0, sort: '-date' })).docs as unknown as Post[])
export const getMenu = () => global<{ items: MenuItem[]; cta: MenuLink }>('header')
export const getHome = () =>
  global<{
    hero: Img
    title: string
    welcome: { title: string; body: string[]; image: Img }
    teasers: { title: string; text: string; href: string; image: Img }[]
    tour: { title: string; text: string; href: string; image: Img }[]
  }>('home')
