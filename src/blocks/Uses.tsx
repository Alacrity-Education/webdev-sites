import React from 'react'
import { A, Buttons } from '@/components/Md'
import { USES } from '@/data/potatoes'
import { getPotatoes } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Potato varieties listed by what they are for; each heading opens that list on the Cartofi page. */
export async function Uses({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const potatoes = await getPotatoes()
  return (
    <Section {...section}>
      <ul className="uses">
        {USES.map((u) => (
          <li key={u.id}>
            <h3>
              <A href={`/cartofi#${u.id}`}>{u.label}</A>
            </h3>
            <ul>
              {potatoes
                .filter((p) => p.uses.includes(u.id))
                .map((p) => (
                  <li key={p.name}>{p.name}</li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
