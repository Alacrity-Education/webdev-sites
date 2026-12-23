import React from 'react'
import { A } from '@/components/Md'
import { Address, MAP } from '@/components/Place'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps, Source } from './Section'

/** Phone, e-mail, address. Visitors are asked to phone first. */
export const Contact: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const { contact, address, official, fullName, company } = await getClinic()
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
          <dt>Mobil</dt>
          <dd>
            <a href={tel(contact.mobile)}>{contact.mobile}</a>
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
            {!short && `${fullName} (${company})`}
            <Address address={address} />
            <A href={MAP}>Caută adresa pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            <A href="/servicii">Vedeți programul cabinetelor</A>
            {!short && ' și sunați înainte de a veni.'}
          </dd>
        </div>
        {!short && (
          <div>
            <dt>Fax</dt>
            <dd>{contact.fax}</dd>
          </div>
        )}
      </dl>
      {!short && (
        <Source>
          Ne puteți scrie și prin <A href={official.contact}>formularul de pe medclass.ro</A>. Răspundem în cel mult 24 de ore, în limita posibilităților.
        </Source>
      )}
    </Section>
  )
}
