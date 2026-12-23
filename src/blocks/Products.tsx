import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Glyph } from './Glyph'
import { Section, type SectionProps } from './Section'

/** What the company prints, one drawing per product; in groups on the products page. */
export const Products: React.FC<SectionProps & { groups: { title?: string; items: string[] }[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    {groups.map((g, i) => (
      <div className="product-group" key={g.title ?? i}>
        {g.title && <h2>{g.title}</h2>}
        <ul className="products">
          {g.items.map((name) => (
            <li key={name}>
              <Glyph name={name} />
              <span>{joined(name)}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
    <Buttons actions={actions} quiet />
  </Section>
)
