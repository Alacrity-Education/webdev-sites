import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Range } from '@/types'
import { Finder, type FinderRow } from './Finder'

const SMALL = [10, 15, 20, 25, 32, 40]

/** Feeds the finder from the same data as the size tables, plus the small ball valves, which have limits instead of a table. */
export const FinderBlock: React.FC = async () => {
  const [ranges, c] = await Promise.all([getGlobal<Range[]>('ranges'), getGlobal<Contact>('contact')])
  const rows: FinderRow[] = ranges.flatMap((r) =>
    r.groups.flatMap((g) => g.rows.map(({ p, max }) => ({ type: g.type, norm: g.norm, system: g.system, p, sizes: r.sizes.filter((s) => s <= max), at: r.at }))),
  )
  const within = (system: string, low: number, high: number) =>
    [...new Set(rows.filter((r) => r.system === system && r.p >= low && r.p <= high).map((r) => r.p))].map((p) => ({
      type: 'Robinet cu sferă, dimensiuni mici',
      norm: 'DN 10 – DN 40',
      system,
      p,
      sizes: SMALL,
      at: '/produse/robineti-cu-sfera#gama',
    }))
  return <Finder email={c.email} phone={c.phone} rows={[...rows, ...within('PN', 10, 400), ...within('Clasa', 150, 2500)]} />
}
