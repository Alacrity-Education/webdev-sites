import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { data } from '@/data'
import type { DayHours, Hours } from './dates'

/** Tot ce citesc paginile din content/. Doar pe server. */
export type Img = {
  id: number
  url: string
  width: number
  height: number
  alt: string
  focus?: string
  srcset?: string
  /** Copiile din public/images, făcute cu add-photos.mjs. */
  variants?: { url: string; width: number; height: number }[]
}
export type Link = { label: string; href: string; external?: boolean }
export type Field = { name: string; items: { name: string; ores: ('xy' | 'cx' | 'cu')[] }[] }
export type Bars = { caption: string; unit: string; rows: [string, number][] }
export type Block =
  | string
  | { h: string }
  | { list: string[] }
  | { dl: [string, string][] }
  | { link: Link }
  | { bars: Bars }
  | { fields: Field[] }
  | { table: { caption: string; head: string[]; rows: string[][] } }
export type Topic = {
  slug: string
  group: 'geologie' | 'colectii' | 'arii'
  title: string
  lead: string
  blocks: Block[]
  source: string
  image: Img
  facts?: [string, string][]
  docs?: 'limpedea' | 'ilba'
}
export type Specimen = { n: number; name: string; minerals: string[]; mine: string; size?: string; detail: boolean; url: string; width: number; height: number }
export type Model = { name: string; mine: string; url: string }
export type Fee = { label: string; note?: string; price: string }
export type Visit = {
  source: string
  feesSource: string
  feesDate: string
  hours: Hours & { special: { source: string; until: string; periods: { from: string; to: string; hours: DayHours }[] } }
  tickets: string
  fees: Fee[]
  extra: Fee[]
  free: string[]
}
export type Case = { no: string; title: string; text: string; image?: Img }
export type Room = { id: string; title: string; floor: string; range: string; image: Img; text: string[]; quote?: { text: string; by: string }; cases: Case[] }
export type OldShow = { year: string; title: string; place: string; when: string }
export type Show = { title: string; when: string; text: string; url: string; image?: Img }
export type Temporary = { source: Record<'home' | 'ro' | 'abroad', string>; current: Show[]; home: OldShow[]; ro: OldShow[]; abroad: OldShow[] }
export type Event = { id: number; start: string; end?: string; title: string; place: string; text: string; url: string; image?: Img }
export type Doc = { label: string; url: string }
export type Documents = Record<'declarations' | 'interests' | 'functions' | 'reports' | 'rules' | 'purchases' | 'integrity' | 'forms' | 'archive', Doc[]> & {
  management: Record<'limpedea' | 'ilba', Doc[]>
  symposium: { year: string; docs: Doc[] }[]
}

const RAW = new Set(['slug', 'group', 'start', 'end', 'from', 'to', 'until', 'id', 'srcset', 'hours', 'focus', 'mimeType', 'ores', 'docs'])
/** Ține pe același rând „într-o”, „nr. 8”, „20 lei”, „15 m” și „10–12”. */
export const glueText = (v: string) =>
  /^(https?:|\/)/.test(v)
    ? v
    : v
        .replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060')
        .replace(/(?<!\p{L})([Nn]r|[Ss]tr|[Dd]r|[Cc]onf|[Uu]niv|[Ii]ng)\. (?=[\p{L}\d])/gu, '$1.\u00a0')
        .replace(/(\d) (?=(m|km|cm|ha|lei|m\.a|°C|×)(?!\p{L}))/gu, '$1\u00a0')
        .replace(/× (?=\d)/g, '×\u00a0')
        .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
const glue = <T,>(v: T): T => {
  if (typeof v === 'string') return glueText(v) as T
  if (Array.isArray(v)) return v.map(glue) as T
  if (v && typeof v === 'object')
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, RAW.has(k) && !Array.isArray(x) ? x : RAW.has(k) && k !== 'docs' ? x : glue(x)])) as T
  return v
}

const all = async <T,>(collection: string, sort = 'order') =>
  glue((await data.find({ collection, limit: 0, sort })).docs as unknown as T[])
const global = async <T,>(slug: string) => glue((await data.findGlobal({ slug })) as T)

export const getTopics = async (group: Topic['group']) => (await all<Topic>('topics')).filter((t) => t.group === group)
export const getEvents = () => all<Event>('events', '-start')
export const getSpecimens = () => global<{ source: string; items: Specimen[] }>('specimens')
export const getModels = () => global<{ source: string; items: Model[] }>('models')
export const getVisit = () => global<Visit>('visit')
export const getPermanent = () => global<{ source: string; sections: Room[] }>('permanent')
export const getTemporary = () => global<Temporary>('temporary')
export const getHistory = () => global<{ source: string; items: { year: string; date: string; text: string }[] }>('history')
export const getDocuments = () => global<Documents>('documents')
export const getTeam = () => global<{ source: string; items: [string, string][] }>('team')
export const getEducation = () => global<{ source: string; lessons: { title: string; text: string; time: string }[] }>('education')
export const getMenu = () => global<{ items: MenuItem[]; cta: MenuLink }>('header')
export const getPhoto = async (id: number) => glue((await data.findByID({ collection: 'media', id })) as unknown as Img)
