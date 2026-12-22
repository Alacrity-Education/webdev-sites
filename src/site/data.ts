import { data } from '@/data'

/** Everything the pages read from content/. Server only. */
export type Photo = { url: string; width: number; height: number; alt: string }
export type Category = 'sala-mare' | 'sala-mica' | 'tineret' | 'alte'
export type Show = {
  id: number
  slug: string
  title: string
  subtitle?: string
  category: Category
  /** Where it is played, when that is not one of the two halls. */
  place?: string
  hall?: string
  note?: string
  age: string | null
  minutes: number | null
  duration?: string
  photo: Photo
  gallery: Photo[]
  credits: [string, string][]
  body: string[]
  source: string
}
export type Performance = { date: string; time: string; show: string; hall: string; price: string | null; premiere?: boolean }
export type News = { id: number; slug: string; date: string; title: string; photo: Photo; body: string[]; source: string }
export type Edition = { number: string; dates: string; theme: string; url: string | null }
export type FestivalDay = { day: string; items: { time: string; place: string; lines: string[] }[] }

const global = async <T,>(slug: string) => (await data.findGlobal({ slug })) as T

/** Keeps "într-o" and "Cluj-Napoca" on one line, without touching addresses inside tags. */
const glue = (html: string) =>
  html.split(/(<[^>]+>)/).map((t) => (t.startsWith('<') ? t : t.replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060'))).join('')
const glued = <T extends { body: string[] }>(docs: T[]) => docs.map((d) => ({ ...d, body: d.body.map(glue) }))

export const getShows = async () =>
  glued((await data.find({ collection: 'shows', limit: 0, sort: 'id' })).docs as unknown as Show[])
export const getNews = async () =>
  glued((await data.find({ collection: 'news', limit: 0, sort: '-date' })).docs as unknown as News[])
export const getProgramme = () => global<{ checked: string; source: string; events: Performance[] }>('program')
export const getFestival = () => global<{ editions: Edition[]; programme: FestivalDay[] }>('festival')
export const getTeam = () => global<{ name: string; role: string; photo: string }[]>('team')
export const getAnnouncements = () => global<{ date: string; title: string; url: string; pdf: boolean; page: string }[]>('announcements')
export const getPress = () => global<{ date: string; title: string; url: string }[]>('press')
export const getVideos = () => global<{ date: string; title: string; url: string }[]>('videos')
export const getBlog = () => global<{ date: string; title: string; author: string; excerpt: string; url: string }[]>('blog')
