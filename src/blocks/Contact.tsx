import React from 'react'
import { A } from '@/components/Md'
import { Address, STREET_MAP } from '@/components/Place'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Phone, e-mail, address. No hours are published, so visitors are asked to phone first. */
export const Contact: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const { contact, address, fullName } = await getClinic()
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>Programări</dt>
          <dd>
            <a className="big" href={tel(contact.phone)}>
              {contact.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {!short && fullName}
            <Address address={address} />
            <A href={STREET_MAP}>Caută strada pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>Sunați înainte de a veni.</dd>
        </div>
        {!short && (
          <div>
            <dt>Fax</dt>
            <dd>{contact.fax}</dd>
          </div>
        )}
      </dl>
      </Section>
  )
}
