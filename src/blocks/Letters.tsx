import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { name: string; date?: string; text: string; links?: Action[] }[] }

/** Letters of recommendation published by the firm: who wrote, when, what about, and the letter itself. */
export const Letters: React.FC<Props> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="letters">
      {items.map((i) => (
        <li key={i.name}>
          <div>
            <h3>{joined(i.name)}</h3>
            {i.date && <p className="date">{joined(i.date)}</p>}
          </div>
          <div>
            <p>
              <Md>{i.text}</Md>
            </p>
            {i.links && (
              <p className="letter-links">
                {i.links.map((l) => (
                  <A href={l.href} key={l.href}>
                    {l.label}
                  </A>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
