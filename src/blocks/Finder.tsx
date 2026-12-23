import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { pest: string; active?: Action[]; free?: Action[] }

const Links: React.FC<{ label: string; items?: Action[] }> = ({ label, items }) => (
  <div>
    {items && (
      <>
        <p className="finder-label">{label}</p>
        <ul>
          {items.map((l) => (
            <li key={l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
      </>
    )}
  </div>
)

/** Pest by pest: which products work with an active substance and which without poison. */
export const Finder: React.FC<SectionProps & { rows: Row[] }> = ({ rows, ...section }) => (
  <Section {...section}>
    <ul className="finder">
      {rows.map((r) => (
        <li key={r.pest}>
          <h3>{joined(r.pest)}</h3>
          <Links items={r.active} label="Cu substanță activă" />
          <Links items={r.free} label="Fără otravă" />
        </li>
      ))}
    </ul>
  </Section>
)
