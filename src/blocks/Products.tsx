import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text?: string; image: Media; facts?: { label: string; value: string }[] }

/** Cards with a small picture and, for machines, the published figures. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`products${items[0]!.facts ? ' with-facts' : ''}`}>
      {items.map((p) => (
        <li key={p.title}>
          <div className="plate">
            <Picture media={p.image} />
          </div>
          <div>
            {section.title ? <h3>{joined(p.title)}</h3> : <h2 className="as-h3">{joined(p.title)}</h2>}
            {p.text && <p>{joined(p.text)}</p>}
            {p.facts && (
              <dl>
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{joined(f.label)}</dt>
                    <dd>{joined(f.value)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
