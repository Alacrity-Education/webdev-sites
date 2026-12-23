import React from 'react'
import { A } from '@/components/Md'
import { Address } from '@/components/Place'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Phones, address and landmark. No opening hours are published, so visitors are asked to phone first. */
export const Contact: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const { contact, address } = await getClinic()
  return (
    <Section {...section}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          <dd>
            {[contact.phone, contact.mobile].map((n) => (
              <a className="big" href={tel(n)} key={n}>
                {n}
              </a>
            ))}
            <p>Sunați înainte de a veni, ca să confirmați programul.</p>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <Address address={address} />
            <p>{address.landmark}</p>
            <p>
              <A href={address.map}>Caută adresa pe hartă</A>
            </p>
          </dd>
        </div>
        {!short && (
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
        )}
      </dl>
    </Section>
  )
}
