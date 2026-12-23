import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Group } from '@/types'

/** The other pages of the same catalogue group. */
export async function Related({ slug }: { slug: string }) {
  const { groups } = await getGlobal<{ groups: Group[] }>('catalog')
  const group = groups.find((g) => g.items.some((i) => i.slug === slug))
  if (!group) throw new Error(`content/globals/catalog.json: "${slug}" is in no group`)
  return (
    <nav aria-labelledby="alte-produse" className="wrap related">
      <h2 id="alte-produse">Alte produse: {joined(group.title.toLowerCase())}</h2>
      <ul>
        {group.items
          .filter((i) => i.slug !== slug)
          .map((i) => (
            <li key={i.slug}>
              <Link href={`/produse/${i.slug}`}>{joined(i.label)}</Link>
            </li>
          ))}
        <li>
          <Link href="/produse">Toate produsele</Link>
        </li>
      </ul>
    </nav>
  )
}
