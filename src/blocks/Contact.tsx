import React from 'react'
import { A } from '@/components/Md'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { directions } from './Points'
import { Address } from './Visit'
import { Section, Source } from './Section'

/** Phones, e-mail and address beside the published hours. The form stays on the official website. */
export const Contact: React.FC<{ emailSource?: string }> = async ({ emailSource }) => {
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
            {contact.mobile && (
              <div>
                <dt>Mobil</dt>
                <dd className="big">
                  <a href={tel(contact.mobile)}>{contact.mobile}</a>
                </dd>
              </div>
            )}
            {contact.fax && (
              <div>
                <dt>Fax</dt>
                <dd>{contact.fax}</dd>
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
          <p className="actions after">
            <A className="btn" href={directions(p)}>
              Traseu
            </A>
            {official.form && (
              <A className="btn btn-line" href={official.contact}>
                Formular de contact
              </A>
            )}
          </p>
        </div>
        <div className="services">
          {p.services.map((s) => (
            <div key={s.label}>
              <h2>{s.label}</h2>
              {s.hours ? <WeekHours hours={s.hours} unknown={s.unknown} /> : <p className="time">{s.time}</p>}
            </div>
          ))}
        </div>
      </div>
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
