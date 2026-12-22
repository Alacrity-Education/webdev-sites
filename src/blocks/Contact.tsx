import React from 'react'
import { A, joined } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { directions } from './Points'
import { Address, Time } from './Visit'
import { Section, Source } from './Section'

/** Phone, e-mail, address, hours in short. The form stays on the official website. */
export const Contact: React.FC<{ emailSource?: string; more: { label: string; href: string } }> = async ({ emailSource, more }) => {
  const { contact, points, official, checked } = await getLab()
  const several = points.length > 1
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
          {contact.email && (
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
          )}
          {!several && (
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address point={p} />
              </dd>
            </div>
          )}
          {!several &&
            p.services.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <Time href={more.href} service={s} />
                </dd>
              </div>
            ))}
        </dl>
        <div className="stack">
          <h2>Cum ajungeți{official.form && ' sau ne scrieți'}</h2>
          {official.form && (
            <p>
              Formularul de contact este pe <A href={official.contact}>{joined('site-ul oficial')}</A>.
            </p>
          )}
          <p className="actions">
            {!several && (
              <A className="btn btn-line" href={directions(p)}>
                Traseu
              </A>
            )}
            <A className="btn btn-line" href={more.href}>
              {more.label}
            </A>
          </p>
          {!several && p.lat && p.lng && <MapFrame lat={p.lat} lng={p.lng} title={p.name} />}
        </div>
      </div>
      {several && (
        <ul className="contact-points">
          {points.map((x) => (
            <li className="card" key={x.id}>
              <h2>{x.name}</h2>
              <p>
                <Address point={x} />
              </p>
              {x.services.map((s) => (
                <p key={s.label}>
                  {s.label}: <Time href={`${more.href}#${x.id}`} service={s} />
                </p>
              ))}
              {x.phone && (
                <p>
                  <a href={tel(x.phone)}>{x.phone}</a>
                </p>
              )}
              <p className="actions">
                <A className="btn btn-line" href={directions(x)}>
                  Traseu
                </A>
              </p>
            </li>
          ))}
        </ul>
      )}
      <Source>
        Date de pe <A href={official.contact}>pagina oficială de contact</A>
        {contact.email && emailSource && (
          <>
            ; adresa de e-mail este cea din <A href={emailSource}>nota despre datele personale</A>
          </>
        )}
        . Citite la {checked}.
      </Source>
    </Section>
  )
}
