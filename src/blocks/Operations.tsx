import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { Fact } from '@/types'
import { Bullets, Section, type SectionProps } from './Section'

type Item = { id: string; title: string; text?: string[]; facts?: Fact[]; list?: string[]; after?: string }

/** Workshop operations, one row each: name, what it is, and the sizes the workshop takes. */
export const Operations: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {items.map((s) => (
        <li id={s.id} key={s.id}>
          <h3>{joined(s.title)}</h3>
          <div className="prose">
            <Paragraphs text={s.text} />
            {s.facts && (
              <dl className="facts">
                {s.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{joined(f.label)}</dt>
                    <dd>
                      <Md>{f.value}</Md>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <Bullets items={s.list} />
            {s.after && <p>{joined(s.after)}</p>}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
