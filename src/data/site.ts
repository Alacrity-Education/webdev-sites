/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { t } from '@/strings'
import type { Company, Lang, Model, Page, PhotoRef, Promo, ShownPhoto } from '@/types'
import { data } from '.'

export const getPages = async (lang?: Lang) =>
  ((await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[]).filter((p) => !lang || p.lang === lang)
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getCompany = () => getGlobal<Company>('company')

const getList = async <T>(key: string) => {
  const found = (await data.find({ collection: 'models', where: { key: { equals: key } }, limit: 0 })).docs[0] as { items: T[] } | undefined
  if (!found) throw new Error(`content/models: no list "${key}"`)
  return found.items
}
export const getModels = (key: string) => getList<Model>(key)
export const getPromos = () => getList<Promo>('promos')

/** The photo of a model or an offer, with its alt text. */
export const photoOf = (m: Pick<Model, 'name' | 'photo'>, lang: Lang): ShownPhoto | undefined =>
  m.photo && { ...m.photo, alt: `${m.photo.kind === '3d' ? t(lang).photo3d : t(lang).photoOf}: ${m.name[lang]}` }

export const getPhoto = async (ref: PhotoRef | undefined, lang: Lang): Promise<ShownPhoto | undefined> => {
  if (!ref || 'src' in ref) return ref
  const model = (await getModels(ref.list)).find((m) => m.name.ro === ref.name)
  const photo = model && photoOf(model, lang)
  if (!photo) throw new Error(`content/models/${ref.list}.json: no photo for "${ref.name}"`)
  return ref.alt ? { ...photo, alt: ref.alt } : photo
}
