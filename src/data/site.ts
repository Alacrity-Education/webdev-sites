/** Typed shortcuts over the JSON reader, for the pages of this site. */
import type { Machine, MachineGroup, Page, Range } from '@/types'
import { data } from '.'

const all = async <T>(collection: string) =>
  (await data.find({ collection, sort: 'id', limit: 0, depth: 4 })).docs as unknown as T[]

export const getPages = () => all<Page>('pages')
export const getPage = async (slug: string) => (await getPages()).find((p) => p.slug === slug)
export const getMachines = () => all<Machine>('machines')
export const getGroups = () => all<MachineGroup>('machine-groups')
export const getRanges = () => all<Range>('ranges')
export const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const groupHref = (g: MachineGroup) => g.href ?? `/espresoare/${g.slug}`
