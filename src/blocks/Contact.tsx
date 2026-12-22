import React from 'react'
import { A, Md } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Missing, Section, Source } from './Section'
import { Address } from './Visit'

/** Phone, e-mail, address, map; hours for samples; the two published versions of the working hours. */
export const Contact: React.FC<{ place: string; schedules: { where: string; text: string; note?: string }[] }> = async ({ place, schedules }) => {
  const { contact, address, mapQuery, collection, official, checked } = await getLab()
  return (
    <Section>
      <div className="split split-top">
        <div className="stack">
          <dl className="facts">
            <div>
              <dt>Telefon/fax</dt>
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
                <Address lines={address} />
              </dd>
            </div>
          </dl>
          <p>{place}</p>
          <div className="actions">
            <A className="btn btn-line" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`}>
              Traseu
            </A>
            <MapFrame query={mapQuery} />
          </div>
        </div>
        <div className="hours">
          <div>
            <h2>Recoltare probe biologice</h2>
            <WeekHours hours={collection} />
            <p className="open-now">Programul nu are dată pe site-ul oficial. Sunați înainte de a veni.</p>
          </div>
          <div className="stack">
            <h2>Program de lucru, luni–vineri</h2>
            <Missing>
              programul corect. Site-ul oficial arată două variante, fără dată. Sunați înainte de a veni.
            </Missing>
            <dl className="schedules">
              {schedules.map((s) => (
                <div key={s.text}>
                  <dt>
                    <Md>{s.where}</Md>
                  </dt>
                  <dd>
                    <strong>{s.text}</strong>
                    {s.note && `, ${s.note}`}
                  </dd>
                </div>
              ))}
            </dl>
            <p>Sâmbătă, duminică și de sărbătorile legale: închis.</p>
          </div>
        </div>
      </div>
      <Source>
        Date de pe <A href={official.contact}>pagina oficială de contact</A> și din coloana ei din stânga, citite la {checked}.
      </Source>
    </Section>
  )
}
