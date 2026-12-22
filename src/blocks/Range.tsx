import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Materials } from '@/types'
import { Section, type SectionProps } from './Section'

/** The list of materials (content/globals/materials.json). `full` adds the notes and the ids the menu links to. */
export async function Range({ full, ...section }: SectionProps & { full?: boolean }) {
  const { items } = await getGlobal<Materials>('materials')
  return (
    <Section {...section}>
      <ul className={`range${full ? ' range-full' : ''}`}>
        {items.map((m) => (
          <li id={full ? m.id : undefined} key={m.id}>
            <h3>{full && m.href.includes('#') ? joined(m.title) : <A href={m.href}>{m.title}</A>}</h3>
            {m.lines && <p>{joined(m.lines.join(', '))}</p>}
            {!full && !m.lines && <p className="muted">sortimentul se află la telefon</p>}
            {full && m.note && (
              <p className="muted">
                <Md>{m.note}</Md>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
