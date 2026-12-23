import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Fact, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { id?: string; title: string; text?: string; href?: string; image: Media; facts: Fact[] }

/** Three systems side by side, the same figures in each: read across to compare, down to know one. */
export const Profiles: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="profiles" style={{ '--rows': items[0]!.facts.length + 1 } as React.CSSProperties}>
      {items.map((i) => (
        <li id={i.id} key={i.title}>
          <div>
            <Picture className="cut" media={i.image} />
            <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
            {i.text && <p>{joined(i.text)}</p>}
          </div>
          <dl>
            {i.facts.map((f) => (
              <div key={f.label}>
                <dt>{joined(f.label)}</dt>
                <dd>{joined(f.value)}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  </Section>
)
