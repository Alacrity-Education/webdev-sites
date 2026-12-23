/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Category, Group, Page } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

let catalog: Promise<Category[]> | undefined
/** Read once per build process: almost three hundred pages ask for it. */
export const getCatalog = () =>
  (catalog ??= all<Category>('catalog').then((c) => c.sort((a, b) => a.id - b.id)))

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug, depth: 4 })) as T

/** Categories of one group under the headings of the company's menu, in its order. */
export const getSubs = async (group: Group) => {
  const subs = new Map<string, Category[]>()
  for (const c of await getCatalog()) if (c.group === group) subs.set(c.sub, [...(subs.get(c.sub) ?? []), c])
  return [...subs].map(([title, categories]) => ({ title, categories }))
}

export const GROUPS: Record<Group, { title: string; href: string }> = {
  piloti: { title: 'Echipamente pentru piloți', href: '/echipamente-piloti' },
  salvare: { title: 'Salvare și recuperare', href: '/salvare-si-recuperare' },
  parasute: { title: 'Parașute', href: '/parasute' },
}

export const hrefOf = (c: Category) => `${GROUPS[c.group].href}${c.group === 'salvare' && c.products.length ? '/' : '#'}${c.slug}`

/** "14 produse", "23 de produse" */
export const count = (n: number) => (n === 1 ? 'Un produs' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} produse`)

/** Anchor of a menu heading inside its group's page. */
export const subId = (title: string) =>
  title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
