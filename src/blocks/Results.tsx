import React from 'react'
import { Buttons } from '@/components/Md'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Missing, Section, type SectionProps } from './Section'

/** `service`: the id of a results service in lab.json; without it, the first one. */
type Audience = { title: string; needs: string; service?: string }

/**
 * The results stay with the laboratory's own service. Everyone gets the link to its public page, the same one
 * unless the laboratory has several services. An audience whose service does not exist is left out;
 * this site never asks for a code or a password.
 */
export const Results: React.FC<SectionProps & { audiences: Audience[] }> = async ({ audiences, ...section }) => {
  const { results = [], contact } = await getLab()
  if (!results.length)
    return (
      <Section {...section}>
        <Missing>
          unde se văd rezultatele online. Întrebați la telefon, <a href={tel(contact.phone)}>{contact.phone}</a>.
        </Missing>
      </Section>
    )
  const cards = audiences.flatMap((a) => {
    const service = a.service ? results.find((r) => r.id === a.service) : results[0]
    return service ? [{ ...a, action: { label: service.label, href: service.url } }] : []
  })
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {cards.map((a) => (
          <li className="card" key={a.title}>
            <H>{a.title}</H>
            <p>{a.needs}</p>
            <Buttons actions={[a.action]} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
