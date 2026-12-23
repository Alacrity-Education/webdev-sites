import React from 'react'
import { MapFrame } from '@/components/MapFrame'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getClinic } from '@/data/site'
import type { Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

export const Contact: React.FC<SectionProps & { image: Media }> = async ({ image, ...section }) => {
  const { contact } = await getClinic()
  return (
    <Section {...section}>
      <div className="split">
        <dl className="facts">
          <div>
            <dt>Telefon</dt>
            <dd>
              <a className="big" href={tel(contact.phone)}>
                {contact.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>Program</dt>
            <dd>{contact.hours}</dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {contact.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
              <A href={contact.directions}>Indicații de drum</A>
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
        </dl>
        <Picture media={image} />
      </div>
      <div className="after">
        <MapFrame lat={contact.map.lat} lng={contact.map.lng} street={contact.address[0]!} />
      </div>
    </Section>
  )
}
