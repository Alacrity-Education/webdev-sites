import { data } from '@/data'

export type Photo = {
  id: number
  alt: string
  focus: string
  url: string
  width: number
  height: number
  variants: { url: string; width: number; height: number }[]
}
export type Product = { slug: string; title: string; photo: Photo; text: string[] }
export type Project = {
  slug: string
  title: string
  period: string
  money?: string
  funder: string
  photo?: Photo
  text: string[]
  points?: string[]
  after?: string
  todo?: string
  link?: { label: string; href: string }
}
export type Report = { slug: string; title: string; note: string; size: string; href: string }
export type News = { slug: string; date: string; title: string; text: string; href: string; label: string }

const all = async <T>(collection: string, sort = 'order') =>
  (await data.find({ collection, limit: 0, sort })).docs as T[]

export const products = () => all<Product>('produse')
export const projects = () => all<Project>('proiecte')
export const reports = () => all<Report>('rapoarte')
export const news = () => all<News>('stiri', '-date')
export const photo = async (id: number) => (await data.findByID({ collection: 'media', id })) as Photo
