/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Contact, Group } from '@/types'
import { data } from '.'

export const getGroups = async () =>
  ((await data.find({ collection: 'catalog', limit: 0, depth: 5 })).docs as unknown as Group[]).sort((a, b) => a.id - b.id)
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getContact = () => getGlobal<Contact>('contact')

/** An e-mail to the firm with the subject filled in. */
export const mailTo = (email: string, subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`
