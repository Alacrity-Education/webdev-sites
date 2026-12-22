import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getBar } from '@/data/site'
import type { Action, Doc } from '@/types'
import { formatDate } from '@/utilities/dates'
import { Section, type SectionProps } from './Section'

export const FileList: React.FC<{ items: Doc[] }> = ({ items }) => (
  <ul className="files">
    {items.map((f) => (
      <li key={f.title + f.href}>
        {f.href ? <A href={f.href}>{joined(f.title)}</A> : <strong>{joined(f.title)}</strong>}
        {f.meta && <span>{joined(f.meta)}</span>}
      </li>
    ))}
  </ul>
)

type Props = SectionProps & { note?: string; actions?: Action[] }

/** Documents, one per row. */
export const Files: React.FC<Props & { items: Doc[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <FileList items={items} />
    {note && <p className="note">{joined(note)}</p>}
    <Buttons actions={actions} />
  </Section>
)

/** The lawyers' list, from bar.json, with its date. */
export async function Register(props: Props) {
  const { register } = await getBar()
  return <Files {...props} items={register.docs.map((d) => ({ ...d, meta: `PDF, ${formatDate(register.date)}` }))} />
}
