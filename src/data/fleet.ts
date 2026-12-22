import type { Media } from '@/types'
import { getGlobal } from './site'

export type Machine = { id: string; name: string; count: number; image: Media; specs: { label: string; value: string }[] }
/** One type of machine. `one` is its name in the singular, `width` the width of its drawing (all are 112 high). */
export type Group = { id: string; title: string; one: string; drawing: string; width: number; items: Machine[] }

/** The hire list: content/globals/fleet.json. The front page, the list and the photo page all read it. */
export const getFleet = async () => (await getGlobal<{ groups: Group[] }>('fleet')).groups
export const countOf = (g: Group) => g.items.reduce((n, m) => n + m.count, 0)
export const pieces = (n: number) => (n === 1 ? '1 bucată' : `${n} bucăți`)
