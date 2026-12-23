import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** The towns with an address, from content/globals/contact.json. */
export const Places: React.FC<SectionProps & { note?: string }> = async ({ note, ...section }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <ul className="places">
        {c.places.map((p) => (
          <li key={p.town}>
            <h3>{p.town}</h3>
            <p>{joined(p.address)}</p>
            <p>
              <Md>{p.area}</Md>
            </p>
            <p>
              <Md>{`[Căutați adresa pe hartă](${p.map})`}</Md>
            </p>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
