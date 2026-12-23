import React from 'react'
import { A, joined } from '@/components/Md'
import type { Doc } from '@/types'
import { Section, type SectionProps } from './Section'

/** Links to the company's published files, with type and size, in one list or in several under small headings. */
export const Documents: React.FC<SectionProps & { groups: { title?: string; items: (Omit<Doc, 'href'> & { href?: string })[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g, i) => (
      <div className={g.title ? 'doc-group' : undefined} key={g.title ?? i}>
        {g.title && <h2 className="doc-title">{g.title}</h2>}
        <ul className="documents">
          {g.items.map((d) => (
            <li key={d.label}>
              {d.href ? <A href={d.href}>{joined(d.label)}</A> : <span>{joined(d.label)}</span>}
              {d.note && <span className="doc-note">{d.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
