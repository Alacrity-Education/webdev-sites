import React from 'react'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

export const Contact: React.FC<SectionProps> = async (section) => {
  const { contact, points, legalName } = await getLab()
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd className="big">
            <a href={tel(contact.phone)}>{contact.phone}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            {contact.emails.map((e) => (
              <a className="phone" href={`mailto:${e}`} key={e}>
                {e}
              </a>
            ))}
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {legalName}, {points[0]!.address}, {points[0]!.town}
          </dd>
        </div>
      </dl>
    </Section>
  )
}
