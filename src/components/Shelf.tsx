import React from 'react'
import { getPage } from '@/data/site'
import type { Service } from '@/blocks/Services'
import { joined } from './Md'

/** The company's services as bound files on a shelf, one spine each. On phones the files lie in a pile. */
export async function Shelf() {
  const block = (await getPage('servicii'))?.layout.find((b) => b.blockType === 'services')
  const items = (block?.items ?? []) as Service[]
  return (
    <nav aria-label="Serviciile noastre" className="shelf">
      <ul>
        {items.map((s) => (
          <li key={s.id}>
            <a className={`spine spine-${s.colour}`} href={`/servicii#${s.id}`}>
              <span>{joined(s.title)}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
