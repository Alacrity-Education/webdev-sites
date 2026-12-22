import { data } from '@/data'

export type Lang = 'ro' | 'en'
export type Photo = {
  id: number
  alt: string
  altEn?: string
  focus?: string
  url: string
  width: number
  height: number
  variants?: { url: string; width: number; height: number }[]
}
export type Link = { label: string; href: string; date?: string }
export type Section = { title: string; p?: string[]; list?: string[] }
export type Project = {
  slug: string
  title: string
  menu: string
  inMenu: boolean
  start?: string
  end?: string
  period?: string
  summary: string
  funder?: string
  partners?: string
  photo: Photo
  links?: Link[]
  sections: Section[]
  note?: string
  en: { title: string; menu?: string; period?: string; summary: string; funder?: string }
}
export type Species = {
  slug: string
  name: string
  latin: string
  photo: Photo
  lead: string
  about: string[]
  threats: string[]
  work: string[]
  links?: Link[]
  en: { name: string; lead: string; threats: string[]; work: string[] }
}
export type Area = {
  slug: string
  name: string
  kind: string
  area?: string
  about: string[]
  threats: string[]
  work: string[]
  en: { name: string; kind: string; area?: string | null; about: string; work: string }
}
export type NewsCat = 'noutati' | 'centru' | 'anunturi' | 'recomandari' | 'rapoarte'
export type News = { date: string; cat: NewsCat; title: string; text: string; path: string; photo?: Photo }
export type Partner = { name: string; nameEn?: string; href?: string }
export type Member = { name: string; role: string; roleEn: string }

const all = async <T>(collection: string, sort = 'order') =>
  (await data.find({ collection, limit: 0, sort })).docs as T[]

export const projects = () => all<Project>('proiecte')
export const species = () => all<Species>('specii')
export const areas = () => all<Area>('arii')
export const news = () => all<News>('stiri', '-date')
export const partners = () => all<Partner>('parteneri')
export const team = () => all<Member>('echipa')
export const photo = async (id: number) => (await data.findByID({ collection: 'media', id })) as Photo
