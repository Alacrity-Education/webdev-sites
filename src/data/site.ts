/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { type Lang, T, num } from '@/i18n'
import type { Block, Brand, Model, Page } from '@/types'
import { data } from '.'

export const getGlobal = async <R>(slug: string) => (await data.findGlobal({ slug })) as R
export const getModels = () => getGlobal<{ brands: Brand[]; models: Model[] }>('models')

export const brandPath = (brand: string, lang: Lang) => `${T[lang].vans}/${brand}`
export const fullName = (m: Model, brands: Brand[]) => `${brands.find((b) => b.slug === m.brand)!.name} ${m.name}`
/** The Transit Farma is a Transit with its own equipment, so it shows the picture of the Transit. */
export const photo = (m: Model) => `/images/modele/${m.brand}-${m.slug.replace(/-farma$/, '')}.webp`
export const volumes = (models: Model[]) => models.flatMap((m) => m.useful ?? []).filter((v): v is number => v !== null)
export const range = (models: Model[], lang: Lang) => {
  const v = volumes(models)
  return T[lang].upTo(num(Math.min(...v), lang), num(Math.max(...v), lang))
}

/** One page for each make, written from content/globals/models.json. */
const brandPages = async (): Promise<Page[]> => {
  const { brands, models } = await getModels()
  const offer = await getGlobal<Record<Lang, Block>>('offer')
  return (['ro', 'en'] as const).flatMap((lang, l) =>
    brands.map((b, i) => {
      const t = T[lang]
      const names = models.filter((m) => m.brand === b.slug).map((m) => m.name)
      const list = names.length > 1 ? names.slice(0, -1).join(', ') + t.and + names.at(-1) : names[0]!
      const other = lang === 'ro' ? 'en' : 'ro'
      return {
        id: 1000 + l * 100 + i,
        lang,
        slug: brandPath(b.slug, lang).slice(1),
        pair: brandPath(b.slug, other),
        parent: { label: lang === 'ro' ? 'Incinte izoterme' : 'Van insulations', href: t.vans },
        title: t.brandTitle(b.name),
        meta: { description: t.brandMeta(b.name, names.join(', ')) },
        hero: { title: t.brandTitle(b.name), lead: t.brandLead(`${b.name} ${list}`) },
        layout: [
          { blockType: 'models', brand: b.slug },
          { blockType: 'build' },
          { blockType: 'brands', title: t.otherBrands, except: b.slug, compact: true },
          offer[lang],
        ],
      }
    }),
  )
}

export const getPages = async () => [
  ...((await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]),
  ...(await brandPages()),
]
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
