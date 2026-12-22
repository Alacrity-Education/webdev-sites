import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import type { Action, Doc } from '@/types'
import { Section, type SectionProps } from './Section'

export const FileList: React.FC<{ items: Doc[] }> = ({ items }) => (
  <ul className="files">
    {items.map((f) => (
      <li key={f.title + f.href}>
        {f.href ? <A href={f.href}>{joined(f.title)}</A> : <strong>{joined(f.title)}</strong>}
        <span>
          {f.meta && joined(f.meta)}
          {f.status && <span className="tag tag-past">{f.status}</span>}
        </span>
      </li>
    ))}
  </ul>
)

/** Documents, one per row. */
export const Files: React.FC<SectionProps & { note?: string; actions?: Action[]; items: Doc[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <FileList items={items} />
    {note && <p className="note">{joined(note)}</p>}
    <Buttons actions={actions} />
  </Section>
)
