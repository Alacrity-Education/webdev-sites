import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Column = { title: string; text?: string; rows: { label: string; href: string }[]; action: Action }

/** Two lists side by side: what is made and what is serviced. Each row leads to its entry. */
export const Lists: React.FC<SectionProps & { columns: Column[] }> = ({ columns, ...section }) => (
  <Section {...section}>
    <div className="lists">
      {columns.map((c) => (
        <div key={c.title}>
          <h2>{c.title}</h2>
          {c.text && <p>{joined(c.text)}</p>}
          <ul className="rows">
            {c.rows.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{joined(r.label)}</Link>
              </li>
            ))}
          </ul>
          <Buttons actions={[c.action]} quiet />
        </div>
      ))}
    </div>
  </Section>
)
