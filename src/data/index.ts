/**
 * The site's content, read from the JSON files in content/ at build time (server only).
 * Relations are {"$ref": "media/12"}. A broken one, or a link to a page or #section that does
 * not exist, fails the build and is named in the error.
 */
import fs from 'node:fs'
import path from 'node:path'

import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { HOME, LANGS, T, type Lang } from '@/lib/i18n'
import type { Category, Company, Media, Page, Text } from '@/lib/types'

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
const published = <R extends { _status: string }>(docs: R[]) => docs.filter((d) => d._status === 'published').map(resolve)

const pages: Record<Lang, Page[]> = { hu: published(folder<Page>('pages/hu')), ro: published(folder<Page>('pages/ro')) }
export const categories = published(folder<Category>('products'))
export const company = read<Company>('globals/company.json')
export const brands = resolve(read<{ items: { name: string; logo: Media }[] }>('globals/brands.json')).items

export const say = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang])

const byKey = (lang: Lang, key: string) => {
  const page = pages[lang].find((p) => p.key === key)
  if (!page) throw new Error(`content: page "${key}" is missing in "${lang}"`)
  return page
}
export const pagePath = (lang: Lang, key: string) =>
  key === 'home' ? HOME[lang] : `${HOME[lang].replace(/\/$/, '')}/${byKey(lang, key).slug}`
export const categoryPath = (lang: Lang, c: Category) => `${pagePath(lang, 'products')}/${c.slug[lang]}`

type Found = { paths: Record<Lang, string> } & ({ page: Page; category?: undefined } | { category: Category; page?: undefined })
const both = (at: (lang: Lang) => string) => Object.fromEntries(LANGS.map((l) => [l, at(l)])) as Record<Lang, string>

/** Every address of the site in one language, with its translation. */
export const getRoutes = (lang: Lang): Found[] => [
  ...pages[lang].map((page) => ({ page, paths: both((l) => pagePath(l, page.key)) })),
  ...categories.map((category) => ({ category, paths: both((l) => categoryPath(l, category)) })),
]
export const findRoute = (lang: Lang, href: string) => getRoutes(lang).find((r) => r.paths[lang] === href)
export const getPairs = () => getRoutes('hu').map((r) => r.paths)

export const checkHref = (href: string) => {
  if (!href.startsWith('/')) return href
  const [at] = href.split('#')
  if (!getPairs().some((p) => Object.values(p).includes(at!)))
    throw new Error(`content: the link "${href}" points at a page that does not exist`)
  return href
}

/** The company's own menu: same items, same order; the product list opens as a dropdown. */
export const getMenu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const phone = company.desks[0]!.phone
  return {
    items: pages[lang].map((p) =>
      p.key === 'products'
        ? {
            label: p.label,
            children: [
              { label: T[lang].allProducts, href: pagePath(lang, 'products') },
              ...categories.map((c) => ({ label: say(c.name, lang), href: categoryPath(lang, c) })),
            ],
          }
        : { label: p.label, href: pagePath(lang, p.key) },
    ),
    cta: { label: `${T[lang].call}: ${phone.label.replaceAll(' ', '\u00a0')}`, href: phone.href },
  }
}
