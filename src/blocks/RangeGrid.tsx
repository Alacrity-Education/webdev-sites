import React from 'react'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Contact, Range } from '@/types'
import { Section, type SectionProps } from './Section'

/** Front page: every machine, in the order of the company's own site. The last cell says who to call.
 *  Plain links: after a full page load the browser marks the chosen machine with :target. */
export async function RangeGrid({ ask, ...section }: SectionProps & { ask: { title: string; text: string } }) {
  const [{ items }, { phones }] = await Promise.all([getGlobal<Range>('utilaje'), getGlobal<Contact>('contact')])
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((i) => (
          <li key={i.id}>
            <a className="card" href={`/utilaje#${i.id}`}>
              <Picture media={i.image} sizes="(min-width: 60rem) 17rem, (min-width: 40rem) 30vw, 45vw" />
              <h3>{i.name}</h3>
            </a>
          </li>
        ))}
        <li className="ask">
          <h3>{ask.title}</h3>
          <p>{ask.text}</p>
          <p className="ask-phones">
            {phones.map((p) => (
              <a href={p.href} key={p.href}>
                {p.label}
              </a>
            ))}
          </p>
        </li>
      </ul>
    </Section>
  )
}
