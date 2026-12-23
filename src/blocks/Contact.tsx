import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { WeekHours } from '@/components/WeekHours'
import { getClinic } from '@/data/site'
import type { Clinic } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

export const Address: React.FC<{ clinic: Clinic }> = ({ clinic }) =>
  clinic.address.map((l) => (
    <span className="line" key={l}>
      {l.replace('nr. ', 'nr. ')}
    </span>
  ))

export const Phones: React.FC<{ clinic: Clinic }> = ({ clinic }) =>
  clinic.contact.phones.map((n) => (
    <a className="phone" href={tel(n)} key={n}>
      {n}
    </a>
  ))

/** A search for the street address: the clinic publishes no coordinates. */
const mapLink = (c: Clinic) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address.join(', '))}`

type Which = keyof Clinic['hours']

/** Opening hours, one table for each name in `show`. */
export const HoursBlock: React.FC<SectionProps & { show?: Which[] }> = async ({ show = ['centru', 'recoltare', 'farmacie'], ...section }) => {
  const { hours } = await getClinic()
  return (
    <Section {...section}>
      <div className="weeks">
        {show.map((k) => (
          <WeekHours hours={hours[k]} key={k} />
        ))}
      </div>
    </Section>
  )
}

/** Phones, address and opening hours together, for the front page and the contact page. */
export const Visit: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const c = await getClinic()
  return (
    <Section {...section}>
      <div className="visit">
        <div>
          <h3>Telefon</h3>
          <p className="visit-phones">
            <Phones clinic={c} />
          </p>
          {full && <p>Fax: {c.contact.fax.replace(/ /g, ' ')}</p>}
        </div>
        <div className="stack">
          <h3>Adresă</h3>
          <p>
            <Address clinic={c} />
          </p>
          <p>
            <A href={mapLink(c)}>Căutați adresa pe hartă</A>
          </p>
          <p>
            <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
          </p>
          {full && <Paragraphs text={[`[Formularul de contact al centrului](${c.official.contact})`, `Pe Facebook: ${c.contact.facebook}`]} />}
        </div>
        <WeekHours hours={c.hours.centru} />
      </div>
    </Section>
  )
}
