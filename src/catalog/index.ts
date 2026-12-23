/** The products, read from content/catalog. Import it in server components only: the files are large. */
import ro from '../../content/catalog/ro.json'
import de from '../../content/catalog/de.json'
import type { Lang } from '@/i18n'
import type { Category } from '@/types'

export const CATALOG = { ro, de } as unknown as Record<Lang, Category[]>
export const productsPath = (lang: Lang) => (lang === 'ro' ? '/produse' : '/de/produkte')
export const categoryPath = (lang: Lang, c: Pick<Category, 'slug'>) => `${productsPath(lang)}/${c.slug}`
export const sizeOf = (c: Category) => c.groups.reduce((n, g) => n + g.items.length, 0)
export const totalOf = (lang: Lang) => CATALOG[lang].reduce((n, c) => n + sizeOf(c), 0)
export const categoryAt = (lang: Lang, slug: string) => CATALOG[lang].find((c) => `${lang === 'ro' ? 'produse' : 'produkte'}/${c.slug}` === slug)
