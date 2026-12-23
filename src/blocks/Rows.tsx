import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** One row per case: who or what it is for, then the pages that answer it. */
export const Rows: React.FC<SectionProps & { items: { label?: string; links: Action[]; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className={items[0]?.label ? 'rows' : 'rows rows-plain'}>
      {items.map((r) => (
        <li key={r.links[0]!.href}>
          {r.label && <h3>{joined(r.label)}</h3>}
          <div>
            <p className="row-links">
              {r.links.map((l) => (
                <A href={l.href} key={l.href}>
                  {l.label}
                </A>
              ))}
            </p>
            <p>
              <Md>{r.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
