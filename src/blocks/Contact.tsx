import React from 'react'
import { A } from '@/components/Md'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, Source } from './Section'
import { Address } from './Visit'

const directions = (address: string[]) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address.join(', '))}`

/** Phone, e-mail and address beside the published week. */
export const Contact: React.FC = async () => {
  const { contact, points, official, checked } = await getLab()
  const p = points[0]!
  return (
    <Section>
      <div className="split split-top">
        <div>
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
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address point={p} />
                în imediata apropiere a Spitalului Municipal Orăștie
              </dd>
            </div>
          </dl>
          <p className="actions after">
            <a className="btn" href={tel(contact.phone)}>
              Sunați
            </a>
            <A className="btn btn-line" href={directions(p.address)}>
              Traseu
            </A>
          </p>
        </div>
        <div>
          <h2>Program actualizat la 23 august 2021</h2>
          {p.services.map((s) => s.hours && <WeekHours hours={s.hours} key={s.label} unknown={s.unknown} />)}
        </div>
      </div>
      <Source>
        Date de pe <A href={official.contact}>pagina oficială de contact</A>, citită la {checked}. Adresa este căutată pe hartă după stradă și număr.
      </Source>
    </Section>
  )
}
