import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { Todo } from './Info'
import { Section } from './Section'

const Phones: React.FC<{ phones: string[] }> = ({ phones }) => (
  <>
    {phones.map((p) => (
      <a className="phone" href={tel(p)} key={p}>
        {p}
      </a>
    ))}
  </>
)

export const Contact = async ({ todo }: { todo: string }) => {
  const c = await getCompany()
  return (
    <Section>
      <div className="split split-top">
        <div className="stack">
          <h2>Telefon și e-mail</h2>
          <dl className="facts">
            <div>
              <dt>Telefon</dt>
              <dd>
                <Phones phones={c.phones} />
              </dd>
            </div>
            <div>
              <dt>Fax</dt>
              <dd className="nowrap">{c.fax}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
          </dl>
          <p>
            Dacă preferați un formular de mesaj, îl găsiți pe <A href={c.source}>pagina de contact de pe ortodac.ro</A>.
          </p>
        </div>
        <div className="stack">
          <h2>Adrese</h2>
          <dl className="facts">
            {c.places.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>
                  <address>
                    {p.lines.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </address>
                  <A href={p.map}>Căutați adresa pe hartă</A>
                </dd>
              </div>
            ))}
          </dl>
          <Todo>{todo}</Todo>
        </div>
      </div>
    </Section>
  )
}

/** Closing strip: how to reach the company. */
export const Ask = async ({ title, text }: { title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(c.phones[0]!)}>
            Sunați {c.phones[0]}
          </a>
          <a className="btn btn-line" href={`mailto:${c.email}`}>
            {c.email}
          </a>
        </p>
      </div>
    </section>
  )
}
