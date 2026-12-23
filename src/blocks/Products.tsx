import React from 'react'
import { Drawing } from '@/components/Drawing'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { name: string; unit?: string; drawing: string }

/** Products of one group: drawing, name and how each is sold. */
export const Products: React.FC<SectionProps & { status?: string; items: Item[] }> = ({ status, items, ...section }) => (
  <Section {...section}>
    {status && <p className="status">{status}</p>}
    <ul className="products">
      {items.map((i) => (
        <li key={i.name}>
          <Drawing name={i.drawing} />
          <div>
            <h3>{joined(i.name)}</h3>
            {i.unit && <p>{joined(i.unit)}</p>}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
