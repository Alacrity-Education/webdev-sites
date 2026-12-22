import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Materials } from '@/types'

/** Links to the other materials, at the end of a product page. */
export async function Others({ current }: { current: string }) {
  const { items } = await getGlobal<Materials>('materials')
  return (
    <nav aria-labelledby="alte-materiale" className="wrap others">
      <h2 id="alte-materiale">Alte materiale</h2>
      <ul>
        {items
          .filter((m) => m.id !== current)
          .map((m) => (
            <li key={m.id}>
              <A href={m.href}>{m.title}</A>
            </li>
          ))}
      </ul>
    </nav>
  )
}
