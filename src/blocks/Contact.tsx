import React from 'react'
import { A } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { Section } from './Section'
import { directions } from './Shops'

export const Contact = async () => {
  const { company: c, source } = await getCompany()
  return (
    <Section>
      <div className="split split-top">
        <div className="stack">
          <h2>Telefon și e-mail</h2>
          <dl className="facts">
            <div>
              <dt>Mobil</dt>
              <dd>
                {c.phones.map((p) => (
                  <a className="phone" href={tel(p)} key={p}>
                    {p}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt>Telefon/fax</dt>
              <dd>
                <a className="phone" href={tel(c.fax)}>
                  {c.fax}
                </a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
          </dl>
          <p>
            Dacă preferați un formular, îl găsiți pe <A href={source}>pagina de contact a site-ului oficial</A>.
          </p>
        </div>
        <div className="stack">
          <h2>Fabrica și sediul</h2>
          <address>
            <strong>{c.name}</strong>
            {c.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <p>Fabrica și magazinul din Valea Seacă au locuri diferite pe hartă.</p>
          <div className="actions">
            <A className="btn btn-line" href={directions(c.factory)}>
              Traseu până la fabrică
            </A>
            <MapFrame place={c.factory} title={c.factory.name} />
          </div>
        </div>
      </div>
    </Section>
  )
}
