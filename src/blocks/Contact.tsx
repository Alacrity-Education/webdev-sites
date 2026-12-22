import React from 'react'
import { A, Md } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, Source } from './Section'
import { Address } from './Visit'

/** Phones, e-mail and address beside the published hours, then the map. The form stays on the official website. */
export const Contact: React.FC<{ emailSource?: string }> = async ({ emailSource }) => {
  const { contact, points, official, checked } = await getLab()
  const p = points[0]!
  return (
    <Section>
      <div className="split split-top">
        <div>
          <dl className="facts">
            <div>
              <dt>Telefon și fax</dt>
              <dd className="big">
                <a href={tel(contact.phone)}>{contact.phone}</a>
              </dd>
            </div>
            {contact.mobile && (
              <div>
                <dt>Mobil</dt>
                <dd className="big">
                  <a href={tel(contact.mobile)}>{contact.mobile}</a>
                </dd>
              </div>
            )}
            {contact.email && (
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
            )}
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address point={p} />
              </dd>
            </div>
          </dl>
          <div className="actions after">
            <A className="btn" href={p.place}>
              Traseu în Google Maps
            </A>
            {official.form && (
              <A className="btn btn-line" href={official.contact}>
                Formular de contact
              </A>
            )}
          </div>
        </div>
        <div className="services">
          {p.services.map((s) => (
            <div key={s.label}>
              <h2>{s.label}</h2>
              {s.hours && <WeekHours hours={s.hours} unknown={s.unknown} />}
            </div>
          ))}
          {p.note && (
            <p>
              <Md>{p.note}</Md>
            </p>
          )}
        </div>
      </div>
      <MapFrame src={p.map} title={p.name} />
      <Source>
        Date de pe <A href={official.contact}>pagina oficială de contact</A>
        {contact.email && emailSource && (
          <>
            ; adresa de e-mail este cea din <A href={emailSource}>politica de confidențialitate</A>
          </>
        )}
        . Citite la {checked}.
      </Source>
    </Section>
  )
}
