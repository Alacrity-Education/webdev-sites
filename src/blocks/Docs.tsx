import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Doc = { code?: string; name: string; href: string; type?: string; text?: string }

/** Documents, one per line: code or number, title, file type. */
export const Docs: React.FC<SectionProps & { items: Doc[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className={items.some((d) => d.code) ? 'docs docs-coded' : 'docs'}>
      {items.map((d) => (
        <li key={d.href}>
          {d.code && <span className="doc-code">{joined(d.code)}</span>}
          <span className="doc-name">
            <A href={d.href}>{joined(d.name)}</A>
            {d.text && <span className="doc-text">{joined(d.text)}</span>}
          </span>
          {d.type && <span className="doc-type">{d.type}</span>}
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
