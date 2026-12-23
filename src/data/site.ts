/** Typed shortcuts over the JSON reader, for the pages of this site. */
import fs from 'node:fs'
import path from 'node:path'
import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Category, Company, Listing, Listings, Page, Person } from '@/types'
import { data } from '.'

export type Header = { items: MenuItem[]; cta: MenuLink; notice: string; official: string; privacy: string }

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getHeader = async () => (await data.findGlobal({ slug: 'header' })) as Header
export const getCompany = async () => (await data.findGlobal({ slug: 'company' })) as Company
export const getTeam = async () => ((await data.findGlobal({ slug: 'team', depth: 4 })) as { people: Person[] }).people
export const getCategories = async () =>
  ((await data.findGlobal({ slug: 'categories', depth: 4 })) as { items: Category[] }).items

let cache: { date: string; lists: Record<string, Listing[]> } | undefined
/** Every offer list: "apartament/de_vanzare", "hoteluri", "exclusivitati" and so on. */
export const getListings = () => {
  if (cache) return cache
  const file = path.join(process.cwd(), 'content/listings/oferte.json')
  const { date, lists, items } = JSON.parse(fs.readFileSync(file, 'utf8')) as Listings
  const own = new Set(lists.exclusivitati)
  const byId = new Map(items.map((i) => [i.id, own.has(i.id) ? { ...i, x: true as const } : i]))
  return (cache = { date, lists: Object.fromEntries(Object.entries(lists).map(([k, ids]) => [k, ids.map((id) => byId.get(id)!)])) })
}
