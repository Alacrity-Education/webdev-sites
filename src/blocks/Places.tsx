import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** The office and the warehouse (content/globals/contact.json). */
export async function Places(section: SectionProps) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="places">
        {c.places.map((p) => (
          <div className="place" id={p.id} key={p.id}>
            <h3>{p.name}</h3>
            <p>
              {p.lines.map((l) => (
                <span key={l}>
                  {joined(l)}
                  <br />
                </span>
              ))}
            </p>
            {p.hint && <p>{joined(p.hint)}</p>}
            <p className="place-phone">
              <A href={p.phoneHref}>{p.phone}</A>
            </p>
            <p>
              <A href={p.map}>{p.mapLabel}</A>
            </p>
          </div>
        ))}
      </div>
      <p>{c.hours}</p>
    </Section>
  )
}
