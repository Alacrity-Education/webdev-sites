/**
 * The site's content, read from the JSON files in content/ at build time (server only).
 * Relations are {"$ref": "media/12"}. A broken one, or a link to a page that does not exist,
 * fails the build and is named in the error.
 */
import fs from 'node:fs'
import path from 'node:path'

import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Company, Media, Page } from '@/lib/types'

const ROOT = path.join(process.cwd(), 'content')
const read = <R>(file: string): R => {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')) as R
  } catch (err) {
    throw new Error(`content/${file}: ${(err as Error).message}`)
  }
}
const folder = <R extends { id: number }>(name: string): R[] => {
  const docs = fs.readdirSync(path.join(ROOT, name)).filter((f) => f.endsWith('.json')).map((f) => read<R>(`${name}/${f}`))
  if (new Set(docs.map((d) => d.id)).size !== docs.length) throw new Error(`content/${name}: an id is used twice`)
  return docs.sort((a, b) => a.id - b.id)
}

const media = folder<Media>('media')

const resolve = <R>(value: R): R => {
  if (Array.isArray(value)) return value.map(resolve) as R
  if (!value || typeof value !== 'object') return value
  const ref = (value as { $ref?: string }).$ref
  if (typeof ref === 'string') {
    const found = media.find((m) => `media/${m.id}` === ref)
    if (!found) throw new Error(`content: "$ref": "${ref}" does not exist`)
    return found as R
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v)])) as R
}

export const pages = folder<Page>('pages').filter((p) => p._status === 'published').map(resolve)
export const getPage = (slug: string) => pages.find((p) => p.slug === slug)
export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

export const checkHref = (href: string) => {
  if (href.startsWith('/') && !pages.some((p) => pathOf(p.slug) === href.split('#')[0]))
    throw new Error(`content: the link "${href}" points at a page that does not exist`)
  return href
}

export const company = read<Company>('globals/company.json')
export const menu = read<{ items: MenuItem[]; cta: MenuLink }>('globals/header.json')
for (const item of [...menu.items, menu.cta]) checkHref(item.href!)
