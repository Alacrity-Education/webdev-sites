import React from 'react'
import { joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The two showrooms with their phones. */
export async function Showrooms(section: SectionProps) {
  const { showrooms, email } = await getContact()
  return (
    <Section {...section}>
      <ul className="showrooms">
        {showrooms.map((s) => (
          <li id={s.id} key={s.id}>
            {section.title ? <h3>{joined(s.name)}</h3> : <h2 className="as-h3">{joined(s.name)}</h2>}
            <p>{joined(s.place)}</p>
            <p className="phones">
              {s.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
            </p>
            <p>
              {s.person}, <a href={`mailto:${email}`}>{email}</a>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
