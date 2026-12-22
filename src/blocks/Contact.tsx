import React from 'react'
import { A, joined } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { directions } from './Points'
import { Section, Source } from './Section'

/** Phone, e-mail, address, hours in short. The form stays on the official website. */
export const Contact: React.FC<{ emailSource?: string; more: { label: string; href: string } }> = async ({ emailSource, more }) => {
  const { contact, points, official, checked } = await getLab()
  const p = points[0]!
  return (
    <Section>
      <div className="split split-top">
        <dl className="facts">
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <a href={tel(contact.phone)}>{contact.phone}</a>
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {p.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </dd>
          </div>
          {p.services.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.time ?? <A href={more.href}>vedeți programul</A>}</dd>
            </div>
          ))}
        </dl>
        <div className="stack">
          <h2>Cum ajungeți sau ne scrieți</h2>
          <p>
            Formularul de contact este pe <A href={official.contact}>{joined('site-ul oficial')}</A>.
          </p>
          <p className="actions">
            <A className="btn btn-line" href={directions(p)}>
              Traseu
            </A>
            <A className="btn btn-line" href={more.href}>
              {more.label}
            </A>
          </p>
          <MapFrame lat={p.lat} lng={p.lng} title={p.name} />
        </div>
      </div>
      <Source>
        Date de pe <A href={official.contact}>pagina oficială de contact</A>
        {emailSource && (
          <>
            ; adresa de e-mail este cea din <A href={emailSource}>nota despre datele personale</A>
          </>
        )}
        . Citite la {checked}.
      </Source>
    </Section>
  )
}
