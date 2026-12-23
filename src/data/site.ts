/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Lang, Page, Photo, PhotoRef, Ui } from '@/types'
import { LANGS } from '@/types'
import { data } from '.'

export const getPages = async () =>
  (await data.find({ collection: 'pages', sort: 'id', limit: 0, depth: 4 })).docs as unknown as Page[]
/** 'home' is the Romanian front page; the others are 'hu', 'it', 'uk', 'en'. */
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === (slug || 'home'))
export const pathOf = (p: { slug: string }) => (p.slug === 'home' ? '/' : `/${p.slug}`)
export const langOf = (slug: string[] = []): Lang => LANGS.find((l) => l === slug[0]) ?? 'ro'

/** The addresses of one page in every language, in the order of the language switch. */
export const versions = async (key: string) => {
  const pages = (await getPages()).filter((p) => p.key === key)
  return LANGS.map((lang) => ({ lang, href: pathOf(pages.find((p) => p.lang === lang)!) }))
}

/** Outside the Romanian pages the numbers carry the country code. */
export const getContact = async (lang: Lang): Promise<Contact> => {
  const c = (await data.findGlobal({ slug: 'contact' })) as Contact
  return lang === 'ro' ? c : { ...c, phone: c.phoneIntl, fax: c.faxIntl }
}
export const getUi = async (lang: Lang) => (await data.findGlobal({ slug: lang })) as Ui

export const photo = (ref: PhotoRef, ui: Ui): Photo => {
  const image = 'image' in ref ? ref.image : ref
  const caption = 'image' in ref ? ref.caption : image.subject && ui.photos[image.subject]
  if (!caption) throw new Error(`content: photo ${image.id} has no caption for subject "${image.subject}"`)
  return { id: image.id, url: image.url, width: image.width, height: image.height, alt: caption, caption }
}
