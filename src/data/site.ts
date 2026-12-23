/** Typed shortcuts over the JSON reader, for the pages of this site. */
import fs from 'node:fs'
import path from 'node:path'
import type { Family, Lang, Page, Stock } from '@/types'
import { data } from '.'

export const getPages = async (lang?: Lang) =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[]).filter((p) => !lang || p.lang === lang)
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T

const stock: Stock = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/catalog/stoc.json'), 'utf8'))
export const getFamily = (family: Family) => stock.families.find((f) => f.family === family)!.groups
