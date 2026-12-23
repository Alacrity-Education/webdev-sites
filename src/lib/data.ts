/** Content from content/, read at build time (server only). */
import fs from 'node:fs'
import path from 'node:path'

import type { MenuItem } from '@/components/SiteMenu'
import type { Lang } from './routes'

const ROOT = path.join(process.cwd(), 'content')
const read = <T>(file: string) => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')) as T

export type Media = { id: number; alt: Record<Lang, string>; url: string; width: number; height: number }
export type Link = { label: string; href: string }
export type Group = {
  id: string
  name: Record<Lang, string>
  short: Record<Lang, string>
  items: Record<'ro' | 'hu', string>[]
  photos: Media[]
}

const media = fs.readdirSync(path.join(ROOT, 'media')).map((f) => read<Media>(`media/${f}`))
export const photo = (id: number) => {
  const found = media.find((m) => m.id === id)
  if (!found) throw new Error(`content: media/${id} does not exist`)
  return found
}

export const groups = read<(Omit<Group, 'photos'> & { photos: { $ref: string }[] })[]>('globals/products.json').map(
  (g): Group => ({ ...g, photos: g.photos.map((p) => photo(Number(p.$ref.split('/')[1]))) }),
)

export const company = read<{
  name: string
  legalName: string
  phones: [Link, Link]
  mobile: Link
  email: string
  address: Record<Lang, string[]>
  map: string
  official: string
}>('globals/company.json')

export const menu = (lang: Lang) => read<Record<Lang, { items: MenuItem[] }>>('globals/header.json')[lang].items

/** In English with the country code. */
const inLang = (p: Link, lang: Lang): Link => ({ ...p, label: lang === 'en' ? p.label.replace(/^0/, '+40\u00a0') : p.label })
export const phones = (lang: Lang) => company.phones.map((p) => inLang(p, lang)) as [Link, Link]
export const mobile = (lang: Lang) => inLang(company.mobile, lang)
