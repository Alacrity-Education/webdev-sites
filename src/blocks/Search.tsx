import React from 'react'
import { getGlobal } from '@/data/site'
import type { Catalog } from '@/types'
import { CategoryGrid } from './Categories'
import { SearchBox } from './SearchBox'

/** /produse: a search over all products ("rigips" also finds gips-carton), and the categories below it until something is typed. */
export async function Search() {
  const { categories } = await getGlobal<Catalog>('catalog')
  const products = categories.flatMap((k) => k.groups.flatMap((g) => g.items.map((p) => ({ ...p, where: [k.title, g.title, /gips-carton/i.test(p.name) && 'rigips'].filter(Boolean).join(' ') }))))
  return (
    <section className="band band-first">
      <div className="wrap stack">
        <SearchBox products={products}>
          <CategoryGrid categories={categories} groups />
        </SearchBox>
      </div>
    </section>
  )
}
