import React from 'react'
import { A } from '@/components/Md'
import { Week } from '@/components/Week'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Address, phones, e-mail. */
export const Contact: React.FC<SectionProps & { hours?: boolean }> = async ({ hours, ...section }) => {
  const { contact, address, hours: rows } = await getClinic()
  return (
    <Section {...section}>
      <dl className="contact">
        <div>
          <dt>Telefon de gardă</dt>
          <dd>
            <a className="big" href={tel(contact.onCall)}>
              {contact.onCall}
            </a>
          </dd>
        </div>
        <div>
          <dt>Birouri, telefon și fax</dt>
          <dd>
            <a className="big" href={tel(contact.office)}>
              {contact.office}
            </a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a className="mail" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {address.lines.map((l) => (
              <span className="line" key={l}>
                {l.replace('nr. ', 'nr. ')}
              </span>
            ))}
            <A href={address.map}>Caută adresa pe hartă</A>
          </dd>
        </div>
      </dl>
      {hours && <Week hours={rows} />}
    </Section>
  )
}
