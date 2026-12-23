/** Typed shortcuts over the JSON reader. Server only. */
import { data } from '@/data'
import type { About, Archive, Article, Company, Group, Home, Lang, Media, Services } from './types'

const all = async <T>(collection: string) => (await data.find({ collection, sort: 'id', limit: 0 })).docs as unknown as T[]
const one = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

export const getGroups = async () => (await all<Group>('catalog')).sort((a, b) => a.id - b.id)
export const getNews = async () => (await all<Article>('news')).sort((a, b) => b.date.localeCompare(a.date))
/** English readers get the numbers with the country code. */
export const getCompany = async (l: Lang) => {
  const c = await one<Company>('company')
  const abroad = (p: Company['phone']) => (l === 'en' ? { ...p, label: p.label.replace(/^0/, '+40 ') } : p)
  return { ...c, phone: abroad(c.phone), fax: abroad(c.fax) }
}
export const getHome = () => one<Home>('home')
export const getServices = () => one<Services>('services')
export const getAbout = () => one<About>('about')
export const getArchive = () => one<Archive>('archive')
export const getPhoto = async (key: string) => {
  const m = (await all<Media>('media')).find((x) => x.key === key)
  if (!m) throw new Error(`content/media: no photo with key "${key}"`)
  return m
}
