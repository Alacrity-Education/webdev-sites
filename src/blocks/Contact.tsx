import React from 'react'
import { A, Md } from '@/components/Md'
import { Address, directions } from '@/components/Place'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section } from './Section'

/** Phone, address, hours. The message form stays on the official website. */
export const Contact: React.FC<{ note?: string }> = async ({ note }) => {
  const { contact, address, hours, unknown, official, legalName } = await getLab()
  return (
    <Section>
      <div className="split">
        <dl className="facts">
          <div>
            <dt>Programări</dt>
            <dd className="big">
              <a href={tel(contact.phone)}>{contact.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              <Address address={address} />
              <A href={directions(address)}>Traseu pe hartă</A>
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Fax</dt>
            <dd>{contact.fax}</dd>
          </div>
          <div>
            <dt>Firma</dt>
            <dd>{legalName}</dd>
          </div>
        </dl>
        <div>
          <h2>Program</h2>
          <WeekHours hours={hours} unknown={unknown} />
          <p className="after">Pentru duminică și sărbători legale sunați înainte.</p>
          {note && (
            <p className="after">
              <Md>{note}</Md>
            </p>
          )}
        </div>
      </div>
      <p className="after">
        Pentru un mesaj scris folosiți <A href={official.contact}>formularul de pe site-ul oficial</A>.
      </p>
    </Section>
  )
}
