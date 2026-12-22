/**
 * The site's content, read from the JSON files in content/.
 *
 * Server only: do not import it from a 'use client' component.
 *
 * Relations are stored as {"$ref": "media/12"}. A broken one, or a link to a page that does not
 * exist, fails the build and is named in the error.
 */
import { BASE, NEWS, type Lang } from '@/lib/i18n'
import type { EventFile, LibraryHours, Media, Page, Post, PostFile, Site } from '@/lib/types'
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
    if (!media) throw new Error(`content: "$ref": "${ref}" does not exist`)
    return media as R
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v)])) as R
}

export const getPages = (lang: Lang) => folder<Page>(`pages/${lang}`)
export const getPage = (lang: Lang, slug: string): Page | undefined => {
  const page = getPages(lang).find((p) => p.slug === slug)
  return page && resolve(page)
}

const tags = () => readJSON<Record<string, Record<Lang, string>>>('globals/tags.json')

/** Newest first; same day, the lower id first. */
export const getPosts = (lang: Lang): Post[] =>
  once(`posts:${lang}`, () =>
    folder<PostFile>('posts')
      .map(({ ro, hu, ...post }) => {
        const label = tags()[post.tag]?.[lang]
        if (!label) throw new Error(`content: post ${post.id} has the unknown tag "${post.tag}"`)
        return resolve({ ...post, ...(lang === 'ro' ? ro : hu), tagLabel: label })
      })
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id - b.id),
  )
export const getPost = (lang: Lang, slug: string) => getPosts(lang).find((p) => p.slug === slug)

export const pagePath = (lang: Lang, slug: string) => (slug === 'home' ? BASE[lang] || '/' : `${BASE[lang]}/${slug}`)

/** Address of the same page in both languages. */
export const pagePaths = (key: string) => {
  const at = (lang: Lang) => {
    const page = getPages(lang).find((p) => p.key === key)
    if (!page) throw new Error(`content: page "${key}" is missing in "${lang}"`)
    return pagePath(lang, page.slug)
  }
  return { ro: at('ro'), hu: at('hu') }
}
export const postPaths = (id: number) => {
  const at = (lang: Lang) => `${NEWS[lang]}/${getPosts(lang).find((p) => p.id === id)!.slug}`
  return { ro: at('ro'), hu: at('hu') }
}

/** Every address, for the language switch. */
export const getPairs = () => [
  ...getPages('ro').map((p) => pagePaths(p.key)),
  ...getPosts('ro').map((p) => postPaths(p.id)),
]

/** Throws when an internal link points at a page that does not exist, so the build fails. */
export const checkHref = (href: string): string => {
  if (!href.startsWith('/')) return href
  const target = href.split('#')[0]
  const known = once('paths', () => getPairs().flatMap((p) => [p.ro, p.hu]))
  if (!known.includes(target!)) throw new Error(`content: the link "${href}" points at a page that does not exist`)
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

export const getHours = () => readJSON<LibraryHours>('globals/hours.json')
/** Soonest first. */
export const getEvents = () => resolve(folder<EventFile>('events')).sort((a, b) => a.date.localeCompare(b.date))
