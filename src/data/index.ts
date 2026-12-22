/**
 * The site's content, read from the JSON files in content/.
 *
 * Server only: do not import it from a 'use client' component.
 *
 * Relations are stored as {"$ref": "media/12"}. A broken one, or a link to a page that does not
 * exist, fails the build and is named in the error.
 */
import { BASE, LANGS, home, type Lang } from '@/lib/i18n'
import type { Exhibition, LinkItem, Media, Museum, Page, Site } from '@/lib/types'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.join(process.cwd(), 'content')

const readJSON = <R>(file: string): R => {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8')) as R
  } catch (err) {
    throw new Error(`content/${file}: ${(err as Error).message}`)
  }
}

const cache = new Map<string, unknown>()
const once = <R>(key: string, make: () => R): R => {
  if (process.env.NODE_ENV !== 'production') return make()
  if (!cache.has(key)) cache.set(key, make())
  return cache.get(key) as R
}

const folder = <R extends { id: string | number }>(name: string): R[] =>
  once(name, () => {
    const seen = new Set<string>()
    return fs
      .readdirSync(path.join(ROOT, name))
      .filter((f) => f.endsWith('.json'))
      .sort()
      .map((f) => {
        const doc = readJSON<R>(`${name}/${f}`)
        if (doc.id === undefined) throw new Error(`content/${name}/${f}: missing "id"`)
        if (seen.has(String(doc.id))) throw new Error(`content/${name}/${f}: id ${doc.id} is used twice`)
        seen.add(String(doc.id))
        return doc
      })
  })

/** Replaces every {"$ref": "media/<id>"} with its record. */
const resolve = <R>(value: R): R => {
  if (Array.isArray(value)) return value.map(resolve) as R
  if (!value || typeof value !== 'object') return value
  const ref = (value as { $ref?: string }).$ref
  if (typeof ref === 'string') {
    const media = folder<Media>('media').find((m) => `media/${m.id}` === ref)
    if (!media) throw new Error(`content: {"$ref": "${ref}"} does not exist`)
    return media as R
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v)])) as R
}

export const getPages = (lang: Lang) => folder<Page>(`pages/${lang}`)
export const getPage = (lang: Lang, slug: string): Page | undefined => {
  const page = getPages(lang).find((p) => p.slug === slug)
  return page && resolve(page)
}

/** Address of the same page in every language. */
export const pagePaths = (key: string) =>
  Object.fromEntries(
    LANGS.map((lang) => {
      const page = getPages(lang).find((p) => p.key === key)
      if (!page) throw new Error(`content: page "${key}" is missing in "${lang}"`)
      return [lang, page.slug === 'home' ? home(lang) : `${BASE[lang]}/${page.slug}`]
    }),
  ) as Record<Lang, string>

/** Every address, for the language switch. */
export const getPairs = () => once('pairs', () => getPages('hu').map((p) => pagePaths(p.key)))

/** Throws when an internal link points at a page that does not exist, so the build fails. */
export const checkHref = (href: string): string => {
  if (!href.startsWith('/')) return href
  const target = href.split('#')[0]
  if (!getPairs().some((p) => LANGS.some((l) => p[l] === target)))
    throw new Error(`content: the link "${href}" points at a page that does not exist`)
  return href
}

export const getSite = (lang: Lang) => {
  const site = readJSON<Site>(`globals/site.${lang}.json`)
  for (const item of site.nav) {
    if (item.href) checkHref(item.href)
    for (const child of item.children ?? [])
      for (const { href } of 'children' in child ? child.children : [child]) checkHref(href)
  }
  checkHref(site.cta.href)
  return site
}

export const getMuseum = () => readJSON<Museum>('globals/museum.json')
/** The one that closes first comes first. */
export const getExhibitions = () =>
  resolve(readJSON<Exhibition[]>('globals/exhibitions.json')).sort((a, b) => a.end.localeCompare(b.end) || b.start.localeCompare(a.start))
export const getArchive = (list: string): LinkItem[] => {
  const all = readJSON<Record<string, LinkItem[]>>('globals/archives.json')
  if (!all[list]) throw new Error(`content/globals/archives.json: there is no list "${list}"`)
  return all[list]
}
