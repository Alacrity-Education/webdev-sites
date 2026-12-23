import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** From the job a visitor has in mind to the profiles that suit it: one row for each. */
export const Chooser: React.FC<SectionProps & { rows: { need: string; text: string; links: Action[] }[] }> = ({ rows, ...section }) => (
  <Section {...section}>
    <ul className="chooser">
      {rows.map((r) => (
        <li key={r.need}>
          <h3>{joined(r.need)}</h3>
          <p>
            <Md>{r.text}</Md>
          </p>
          <ul>
            {r.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{joined(l.label)}</A>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)
