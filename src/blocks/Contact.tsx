import React from 'react'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phone'
import { Address } from '@/components/Place'
import { WeekHours } from '@/components/WeekHours'
import { getClinic } from '@/data/site'
import { Section, Source } from './Section'

/** Phones, hours, address. */
export const Contact: React.FC = async () => {
  const { contact, address, hours, map, official, checked, legalName } = await getClinic()
  return (
    <Section>
      <div className="split">
        <dl className="facts">
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <Phones contact={contact} />
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              <Address lines={address} />
              <A href={map}>Caută AnimaDok pe hartă</A>
              <p className="note">Numărul 59 este cel de pe site-ul oficial. Harta Google de pe pagina oficială de contact arată numărul 49. Dacă nu găsiți clinica, sunați.</p>
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Firmă</dt>
            <dd>{legalName}</dd>
          </div>
        </dl>
        <div>
          <h2>Program clinică</h2>
          <WeekHours hours={hours} />
        </div>
      </div>
      <Source>
        Date de pe <A href={official.url}>site-ul oficial</A>, citit la {joined(checked)}.
      </Source>
    </Section>
  )
}
