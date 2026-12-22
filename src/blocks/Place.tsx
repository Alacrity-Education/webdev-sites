import React from 'react'
import { A } from '@/components/Md'
import { Address, directions, Phones } from '@/components/Place'
import { StreetMap } from '@/components/StreetMap'
import { WeekHours } from '@/components/WeekHours'
import { getClinic } from '@/data/site'
import { Section, type SectionProps, Source } from './Section'

/** Address and map; `full` adds phones, e-mail and hours (the front page has them in its first screen). */
export const Place: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { address, contact, hours, official, checked, fullName } = await getClinic()
  return (
    <Section {...section}>
      <div className="place">
        <div>
          <dl className="facts">
            {full && (
              <div>
                <dt>Telefon</dt>
                <dd className="big">
                  <Phones contact={contact} />
                </dd>
              </div>
            )}
            {full && (
              <div>
                <dt>Program</dt>
                <dd>
                  <WeekHours hours={hours} />
                  <p className="caution">
                    Orele apar fără dată pe site-ul clinicii. <strong>Sunați înainte de a veni.</strong>
                  </p>
                </dd>
              </div>
            )}
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address address={address} />
                {!full && <span className="line">{address.area}</span>}
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
          </dl>
          <p className="actions after">
            <A className="btn" href={directions(address.point)}>
              Traseu pe Google Maps
            </A>
          </p>
          {full && (
            <Source>
              Date de pe <A href={official.url}>{official.label}</A>, citite la {checked.replace(/ /g, '\u00a0')}.
            </Source>
          )}
        </div>
        <StreetMap label={`Harta străzilor din jurul adresei: ${fullName}, ${address.lines.join(', ')}`} />
      </div>
    </Section>
  )
}

/** The way on from a page of services: phone, with the hours beside it. */
export const Call: React.FC = async () => {
  const { contact, hours } = await getClinic()
  return (
    <Section tone="pale">
      <div className="call">
        <div>
          <h2>Sunați la clinică</h2>
          <p className="big">
            <Phones contact={contact} />
          </p>
        </div>
        <div>
          <WeekHours hours={hours} />
          <p className="caution">Orele apar fără dată pe site-ul clinicii. Sunați înainte de a veni.</p>
        </div>
      </div>
    </Section>
  )
}
