import React from 'react'
import { SearchBox, type Found } from '@/components/SearchBox'
import { getGlobal, getPages } from '@/data/site'
import type { Group, Materials } from '@/types'

/** Search over the categories and over every product of the category pages. */
export async function Search() {
  const [pages, { items }] = await Promise.all([getPages(), getGlobal<Materials>('materials')])
  const list: Found[] = items.map((m) => ({ name: m.title, where: 'Categorie', href: m.href, more: m.text.replace(/\]\([^)]+\)|\[/g, '') }))
  for (const p of pages)
    for (const b of p.layout)
      if (b.blockType === 'catalog')
        for (const g of b.groups as Group[])
          // Tables about sizes repeat names of products already listed above them.
          if (!['elpreco-dimensiuni', 'perete-pe-metru-cub'].includes(g.id))
            for (const r of g.rows) list.push({ name: r[0]!, where: `${p.title}, ${g.title}`, href: `/${p.slug}#${g.id}`, more: r.slice(1).join(' ') })
  return (
    <section className="band" id="cauta">
      <div className="wrap">
        <SearchBox list={list} />
      </div>
    </section>
  )
}
