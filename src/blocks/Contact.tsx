import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, Source } from './Section'

/** Phones, e-mail and how to book. The form stays on the official website. */
export const Contact: React.FC = async () => {
  const { contact, official, checked } = await getLab()
  return (
    <Section>
      <div className="split split-top">
        <dl className="facts">
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <a className="phone" href={tel(contact.phone)}>
                {contact.phone}
              </a>
              {contact.phone2 && (
                <a className="phone" href={tel(contact.phone2)}>
                  {contact.phone2}
                </a>
              )}
            </dd>
          </div>
          {contact.email && (
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
          )}
        </dl>
        <div className="stack">
          <h2>Programări</h2>
          <p>Programările se fac la telefon sau prin e-{'\u2060'}mail. Spuneți specialitatea sau investigația de care aveți nevoie.</p>
          {official.form && (
            <p>
              Puteți trimite un mesaj și prin formularul de contact de pe <A href={official.contact}>site-ul oficial</A>, în josul primei pagini.
            </p>
          )}
          <p className="actions">
            <A className="btn btn-line" href="/medici">
              Medici și specialități
            </A>
          </p>
        </div>
      </div>
      <Source>
        Date de pe <A href={official.contact}>site-ul oficial</A>, citite la {checked}.
      </Source>
    </Section>
  )
}
