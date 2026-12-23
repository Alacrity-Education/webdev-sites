/**
 * The site's content, read from the JSON files in content/ at build time (server only).
 * Relations are {"$ref": "media/12"}. A broken one, or a link to a page that does not exist,
 * fails the build and is named in the error.
 */
import fs from 'node:fs'
import path from 'node:path'

import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { HOME, type Lang } from '@/lib/i18n'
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
const pages: Record<Lang, Page[]> = { ro: folder<Page>('pages/ro'), hu: folder<Page>('pages/hu') }

export const company = read<Company>('globals/company.json')
export const photosOf = (set: string) => {
  const found = media.filter((m) => m.set === set)
  if (!found.length) throw new Error(`content: no photo has "set": "${set}"`)
  return found
}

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

export const getPages = (lang: Lang) => pages[lang].filter((p) => p._status === 'published')
export const getPage = (lang: Lang, slug: string) => {
  const page = getPages(lang).find((p) => p.slug === slug)
  return page && resolve(page)
}

const pathOf = (lang: Lang, slug: string) => (slug === 'home' ? HOME[lang] : `${HOME[lang].replace(/\/$/, '')}/${slug}`)

/** Addresses of one page in both languages. */
export const pagePaths = (key: string): Record<Lang, string> => {
  const at = (lang: Lang) => {
    const page = getPages(lang).find((p) => p.key === key)
    if (!page) throw new Error(`content: page "${key}" is missing in "${lang}"`)
    return pathOf(lang, page.slug)
  }
  return { ro: at('ro'), hu: at('hu') }
}
export const getPairs = () => getPages('ro').map((p) => pagePaths(p.key))

export const checkHref = (href: string) => {
  if (href.startsWith('/') && !getPairs().some((p) => Object.values(p).includes(href.split('#')[0]!)))
    throw new Error(`content: the link "${href}" points at a page that does not exist`)
  return href
}

export const getMenu = (lang: Lang) => {
  const menu = read<Record<Lang, { items: MenuItem[]; cta: MenuLink }>>('globals/header.json')[lang]
  const links = (i: MenuItem): MenuLink[] => [...(i.href ? [i as MenuLink] : []), ...(i.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))]
  for (const { href } of [...menu.items.flatMap(links), menu.cta]) checkHref(href)
  return menu
}
