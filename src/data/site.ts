/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Action, Contact, Lang, Page, Project } from '@/types'
import { data } from '.'

const all = async <T extends { id: number }>(collection: string) =>
  ((await data.find({ collection, limit: 0, depth: 4 })).docs as unknown as T[]).sort((a, b) => a.id - b.id)

export const pathOf = (p: { lang: Lang; slug: string }) =>
  `${p.lang === 'en' ? '/en' : ''}${p.slug ? `/${p.slug}` : ''}` || '/'
export const getPages = () => all<Page>('pages')
export const getPage = async (lang: Lang, slug: string) => (await getPages()).find((p) => p.lang === lang && p.slug === slug)
export const getProjects = () => all<Project>('projects')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
/** Every address with the address of the same page in the other language. */
export const getTwins = async () => {
  const pages = await getPages()
  return Object.fromEntries(
    pages.map((p) => [pathOf(p), pathOf(pages.find((q) => q.key === p.key && q.lang !== p.lang)!)]),
  )
}

type Number = Action & { labelEn: string }
type ContactFile = Contact & { phone: Number; technical: Number; faxEn: string; addressEn: string[] }
/** English pages show the numbers with the country code. */
export const getContact = async (lang: Lang): Promise<Contact> => {
  const c = await getGlobal<ContactFile>('contact')
  if (lang === 'ro') return c
  return {
    ...c,
    phone: { ...c.phone, label: c.phone.labelEn },
    technical: { ...c.technical, label: c.technical.labelEn },
    fax: c.faxEn,
    address: c.addressEn,
  }
}
