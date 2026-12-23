import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Where the spill is → the products made for it. */
export const Situations: React.FC<SectionProps & { items: { where: string; links: Action[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="situations">
      {items.map((i) => (
        <div key={i.where}>
          <dt>{joined(i.where)}</dt>
          <dd>
            {i.links.map((l) => (
              <A href={l.href} key={l.href}>
                {l.label}
              </A>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)
