import React from 'react'
import { Mark } from '@/components/LabelTile'
import { Buttons } from '@/components/Md'
import { FORM, getCatalog } from '@/data/catalog'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Every plant the firm works with and what is made from it. */
export async function Plants({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const { plants, products } = await getCatalog()
  return (
    <Section {...section}>
      <ul className="plants">
        {plants.map((p) => (
          <li key={p.id}>
            <a href={`/produse#${p.id}`}>
              <Mark colour={p.colour} />
              <span>
                <strong>{p.name}</strong>
                <span className="forms">
                  {products.filter((x) => x.plant === p.id).map((x) => FORM[x.category]).join(', ')}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
