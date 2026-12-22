import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Row = { title: string; id?: string; text?: string; list?: string[] }

/** What can be ordered, one row each: name on the left, details and related works on the right. */
export const Trades: React.FC<SectionProps & { rows: Row[] }> = ({ rows, ...section }) => (
  <Section {...section}>
    <ul className="trades">
      {rows.map((r) => (
        <li id={r.id} key={r.title}>
          <h3>{joined(r.title)}</h3>
          <div>
            {r.list && (
              <ul className="bullets cols">
                {r.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
            {r.text && (
              <p>
                <Md>{r.text}</Md>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
