/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Key, Lang } from '@/i18n'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact, Page } from '@/types'
import { data } from '.'

export type Nav = Record<Lang, { items: MenuItem[]; cta: MenuLink }>

export const getPage = async (lang: Lang, key: Key) => {
  const { docs } = await data.find({ collection: 'pages', where: { lang: { equals: lang }, key: { equals: key } }, limit: 0, depth: 3 })
  if (docs.length !== 1) throw new Error(`content/pages: ${docs.length} pages for ${lang} ${key}`)
  return docs[0] as unknown as Page
}
export const getContact = async () => (await data.findGlobal({ slug: 'contact' })) as Contact
export const getNav = async () => (await data.findGlobal({ slug: 'header' })) as Nav
