import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Doc = { label: string; href: string; detail: string }
type Props = SectionProps & { groups: { name: string; note?: string; items: Doc[] }[] }

/** PDF files on the company's own website, each with its date. */
export const Documents: React.FC<Props> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="doc-groups">
      {groups.map((g) => (
        <div key={g.name}>
          <h3>{joined(g.name)}</h3>
          {g.note && <p className="note">{joined(g.note)}</p>}
          <ul className="docs">
            {g.items.map((d) => (
              <li key={d.href}>
                <A href={d.href}>{joined(d.label)}</A>
                <span>{joined(d.detail)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
