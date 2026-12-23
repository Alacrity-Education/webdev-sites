import React from 'react'
import { type Row, FinderClient } from '@/components/FinderClient'
import { getBrands } from '@/data/catalog'

/** Every battery with a filter; without JavaScript it is the whole list, by use. */
export async function Finder({ priceNote }: { priceNote: string }) {
  const rows: Row[] = (await getBrands()).flatMap((b) => b.ranges.flatMap((r) => r.items.map((i) => ({ ...i, brand: b.name }))))
  return <FinderClient priceNote={priceNote} rows={rows} />
}
