import React from 'react'
import { MapFrame } from '@/components/MapFrame'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getClinic } from '@/data/site'
import { Section, type SectionProps } from './Section'

const directions = ({ lat, lng }: { lat: number; lng: number }) => `https://www.google.com/maps/dir/?api=1&destination=${lat}%2C${lng}`

/** Phones, address and hours right under the first screen. */
export const Reach: React.FC = async () => {
  const { address, hours, map } = await getClinic()
  return (
    <section aria-label="Contact" className="reach">
      <div className="wrap">
        <Phones />
        <div>
          <p>
            {address.street}, {address.town}
          </p>
          <A href={directions(map)}>Traseu</A>
        </div>
        <div>
          <p>Consultații cu programare</p>
          <A href="/contact#programare">Cum vă programați</A>
        </div>
        <p className="sr">Program: {hours}</p>
      </div>
    </section>
  )
}

export const Doctors: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <Phones />
  </Section>
)

/** Everything from the official contact page. Its form stays there. */
export const Contact: React.FC = async () => {
  const { address, email, hours, kind, map, official, checked } = await getClinic()
  return (
    <Section>
      <div className="split">
        <dl className="facts">
          <div>
            <dt>Telefon</dt>
            <dd>
              <Phones />
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${email}`}>{email}</a>
            </dd>
          </div>
          <div>
            <dt>Orar</dt>
            <dd>{joined(hours)}</dd>
          </div>
        </dl>
        <div className="stack">
          <h2>{kind}</h2>
          <address>
            {address.street}
            <br />
            {address.town}
          </address>
          <p className="actions">
            <A className="btn btn-line" href={directions(map)}>
              Traseu
            </A>
            <MapFrame lat={map.lat} lng={map.lng} title="Calea Dumbrăvii nr. 149, Sibiu" />
          </p>
          <p className="source">
            Pe hartă este marcat nr. 149, după OpenStreetMap. Datele sunt de pe <A href={official.contact}>pagina oficială de contact</A>, citită la{' '}
            {checked}.
          </p>
        </div>
      </div>
    </Section>
  )
}
