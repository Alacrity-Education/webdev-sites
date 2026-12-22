/** The school's own collections: content/qualifications/ and content/news/. */
import { data } from '@/data'
import type { PhotoDoc } from '@/components/Photo'
import { noBreak } from '@/utilities/noBreak'

export type Qualification = {
  id: number
  order: string
  slug: string
  name: string
  /** One sentence for lists and for the top of the page. */
  summary: string
  /** "Sarcinile asistentului" and "Posibilități de angajare", as the school lists them. */
  tasks: string[]
  jobs: string[]
  /** How each of the three years is split, from the internal regulation 2025–2026. */
  years: string[]
  image?: PhotoDoc
  source: string
}

export type NewsItem = {
  id: number
  /** ISO date, only for sorting. */
  date: string
  when: string
  title: string
  text: string
  items?: string[]
  /** False keeps it off the home page. */
  teaser?: boolean
  /** Set when what the notice announces is over. */
  ended?: string
  links?: { label: string; href: string; note?: string }[]
  source: string
}

const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection: collection as 'pages', sort, limit: 0, pagination: false })
  return noBreak(res.docs) as unknown as T[]
}

export const getQualifications = () => all<Qualification>('qualifications', 'order')
export const getNews = () => all<NewsItem>('news', '-date')
