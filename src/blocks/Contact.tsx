import React from 'react'
import { A } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Missing, Section } from './Section'
import { Address, directions, Hours, Phones } from './Visit'

export const Contact: React.FC = async () => {
  const { contact, address, map, results } = await getLab()
  return (
    <Section>
      <div className="split split-top">
        <dl className="facts">
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <Phones />
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Adresa</dt>
            <dd>
              <Address />
            </dd>
          </div>
          <div>
            <dt>Rezultate</dt>
            <dd>
              <A href={results.url}>{results.label}</A>
              <span className="line">
                Pentru datele de acces, întrebați la <a href={tel(contact.phone)}>{contact.phone}</a>.
              </span>
              <Missing>cum se primesc datele de acces și în cât timp sunt gata rezultatele.</Missing>
            </dd>
          </div>
        </dl>
        <div className="stack">
          <h2>Program</h2>
          <Hours large />
          <h2>Cum ajungeți</h2>
          <p className="actions">
            <A className="btn btn-line" href={directions(address)}>
              Căutați adresa pe Google Maps
            </A>
          </p>
          <MapFrame lat={map.lat} lng={map.lng} />
        </div>
      </div>
    </Section>
  )
}
