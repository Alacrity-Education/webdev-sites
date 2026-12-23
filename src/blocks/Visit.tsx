import React from 'react'
import { A, Buttons, Md } from '@/components/Md'
import { HoursTable } from '@/components/Hours'
import { Picture } from '@/components/Picture'
import { getLab } from '@/data/site'
import type { Action, Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Missing, Section, type SectionProps } from './Section'

export const Address: React.FC = async () =>
  (await getLab()).address.map((l) => (
    <span className="line" key={l}>
      {l}
    </span>
  ))

/** A search for the published address: the firm gives no point on a map. */
const MapLink: React.FC = async () => {
  const { address } = await getLab()
  return (
    <A className="btn btn-line" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}`}>
      Căutați adresa pe hartă
    </A>
  )
}

type Service = { title: string; text?: string; hours: string[]; hoursLabel?: string; phoneLabel: string; phone: string; actions: Action[] }

/** Front page: the laboratory and the practice side by side, each with its hours, number and pages. */
export const Services: React.FC<{ items: Service[]; note: string }> = async ({ items, note }) => {
  const { hours } = await getLab()
  return (
    <section aria-label="Laborator și cabinet" className="band">
      <div className="wrap">
        <ul className="services">
          {items.map((s) => (
            <li key={s.title}>
              <h2>{s.title}</h2>
              {s.text && <p>{s.text}</p>}
              <div className="service-hours">
                {s.hours.map((h) => (
                  <div key={h}>
                    <h3>{s.hoursLabel ?? hours[h]!.label}</h3>
                    <HoursTable hours={hours[h]!} open />
                  </div>
                ))}
              </div>
              <p>
                {s.phoneLabel}{' '}
                <a className="big" href={tel(s.phone)}>
                  {s.phone}
                </a>
              </p>
              <Buttons actions={s.actions} />
            </li>
          ))}
        </ul>
        <p className="note">{note}</p>
      </div>
    </section>
  )
}

/** Week tables; `only` names the ones to show. */
export const HoursBlock: React.FC<SectionProps & { only?: string[] }> = async ({ only, ...section }) => {
  const { hours } = await getLab()
  return (
    <Section {...section}>
      <ul className="weeks">
        {Object.entries(hours)
          .filter(([k]) => !only || only.includes(k))
          .map(([k, h]) => (
            <li key={k}>
              <h3>{h.label}</h3>
              <HoursTable hours={h} />
            </li>
          ))}
      </ul>
    </Section>
  )
}

export const Contact: React.FC<{ image: Media; missing: string }> = async ({ image, missing }) => {
  const { contact } = await getLab()
  return (
    <Section>
      <div className="split split-top">
        <div className="stack">
          <dl className="facts">
            <div>
              <dt>Telefon / fax</dt>
              <dd className="big">
                <a href={tel(contact.phone)}>{contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Mobil laborator</dt>
              <dd className="big">
                <a href={tel(contact.mobile)}>{contact.mobile}</a>
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address />
              </dd>
            </div>
          </dl>
          <p className="actions">
            <MapLink />
          </p>
          <Missing>{missing}</Missing>
        </div>
        <Picture media={image} />
      </div>
    </Section>
  )
}

/** The neurology practice: who, when, where. */
export const Cabinet: React.FC<{ doctor: string; role: string; hours: string; note: string; missing: string }> = async (p) => {
  const { hours, contact } = await getLab()
  return (
    <Section>
      <div className="split split-top">
        <dl className="facts">
          <div>
            <dt>Medic</dt>
            <dd>
              <strong>{p.doctor}</strong>
              <span className="line">{p.role}</span>
            </dd>
          </div>
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <a href={tel(contact.phone)}>{contact.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              <Address />
            </dd>
          </div>
        </dl>
        <div className="stack">
          <h2>Program</h2>
          <HoursTable hours={hours[p.hours]!} />
          <p>{p.note}</p>
        </div>
      </div>
      <Missing>
        <Md>{p.missing}</Md>
      </Missing>
    </Section>
  )
}
