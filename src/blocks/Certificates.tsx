import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { standard: string; subject: string; number: string; issued: string; expires: string; href: string }

/** The certificates the company publishes, each with its dates and its scan. */
export const Certificates: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="certificates">
      {items.map((c) => (
        <li key={c.standard}>
          <h3>{joined(c.standard)}</h3>
          <p>{c.subject}</p>
          <dl>
            <div>
              <dt>Number</dt>
              <dd>{c.number}</dd>
            </div>
            <div>
              <dt>Issued</dt>
              <dd>{joined(c.issued)}</dd>
            </div>
            <div>
              <dt>Valid until</dt>
              <dd>{joined(c.expires)}</dd>
            </div>
          </dl>
          <A className="more" href={c.href}>
            {`${c.standard.split(':')[0]} scan (PDF, in Romanian)`}
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
