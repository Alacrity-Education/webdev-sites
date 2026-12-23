import React from 'react'
import { HoursTable } from '@/components/HoursTable'
import { A, joined } from '@/components/Md'
import { Paw } from '@/components/Paw'
import { Address, mapLink, Phones } from '@/components/Place'
import { getClinic } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The addresses side by side: phones, address, hours. `ids` picks some of them, `service` only one column of
 *  hours, `contact` adds the e-mail. */
export const Locations: React.FC<SectionProps & { ids?: string[]; service?: string; contact?: boolean }> = async ({ ids, service, contact, ...section }) => {
  const { locations } = await getClinic()
  const H = section.title ? 'h3' : 'h2'
  const shown = locations.filter((l) => !ids || ids.includes(l.id))
  return (
    <Section {...section}>
      <div className={shown.length > 1 ? 'locations' : 'locations locations-one'}>
        {shown.map((l) => {
          const hours = l.hours.filter((h) => !service || h.service === service)
          return (
            <div className="location" id={l.id} key={l.id}>
              <div>
                <H className="location-name">
                  <Paw />
                  {l.name}
                </H>
                {!service && <p className="offers">{joined(l.offers.join(', '))}</p>}
                <p className="big">
                  <Phones phones={[l.contact.phone, l.contact.mobile]} />
                </p>
                <div className="where">
                  <Address address={l.address} />
                  {contact && l.address.near && <p>{l.address.near}</p>}
                  <p>
                    <A href={mapLink(l.address.point)}>Traseu pe hartă</A>
                  </p>
                  {contact && (
                    <p>
                      <a href={`mailto:${l.contact.email}`}>{l.contact.email}</a>
                    </p>
                  )}
                </div>
              </div>
              {hours.length > 0 && (
                <div>
                  <HoursTable hours={hours} name={l.name} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/** The ambulance and its own numbers, on a flat band in the second colour of the logo. */
export const Ambulance: React.FC<{ title?: string; text: string; href?: string }> = async ({ title, text, href }) => {
  const { ambulance } = await getClinic()
  return (
    <section className="ambulance">
      <div className="wrap">
        <Paw className="ambulance-paw" />
        <div>
          {title && <h2>{title}</h2>}
          <p>{text}</p>
          {href && (
            <p>
              <A href={href}>Despre ambulanță și pet taxi</A>
            </p>
          )}
        </div>
        <p className="big">
          <Phones phones={ambulance.phones} />
        </p>
      </div>
    </section>
  )
}
