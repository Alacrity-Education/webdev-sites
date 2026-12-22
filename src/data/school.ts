/** The school's own collections: content/classes/ and content/news/. */
import { data } from '@/data'
import type { PhotoDoc } from '@/components/Photo'

export type SchoolClass = {
  id: number
  order: string
  slug: string
  name: string
  /** A shorter name for narrow places. */
  short?: string
  group: string
  summary: string
  body: string[]
  ages?: string
  parts?: { title: string; items?: string[]; text?: string }[]
  quote?: { text: string; by: string }
  teachers: string[]
  /** What the 2026 entrance test asked for; empty when the school published nothing. */
  test: string[]
  /** When that test was held. */
  when?: string
  todo?: string
  images: PhotoDoc[]
  source: string
}

export type NewsItem = {
  id: number
  /** ISO date, only for sorting. */
  date: string
  when: string
  place?: string
  kind: string
  title: string
  text: string
  image?: PhotoDoc
  source: string
}

const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection: collection as 'pages', sort, limit: 0, pagination: false })
  return res.docs as unknown as T[]
}

export const getClasses = () => all<SchoolClass>('classes', 'order')
export const getNews = () => all<NewsItem>('news', '-date')

/** [group name, its classes], in the order the classes are listed. */
export const byGroup = (classes: SchoolClass[]): [string, SchoolClass[]][] => {
  const groups = new Map<string, SchoolClass[]>()
  for (const c of classes) groups.set(c.group, [...(groups.get(c.group) ?? []), c])
  return [...groups]
}
