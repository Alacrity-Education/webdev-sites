import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { Section } from './Section'

export const Contact = async () => {
  const c = await getCompany()
  return (
    <Section>
      <div className="contact">
        <div className="stack">
          <h2>Telefon și e-mail</h2>
          <p className="big-phones">
            {c.phones.map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {p}
              </a>
            ))}
          </p>
          <dl className="facts">
            <div>
              <dt>Telefon/fax</dt>
              <dd>
                <a href={tel(c.fax)}>{c.fax}</a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
          </dl>
        </div>
        <address className="stack">
          <h2>{c.workshop.title}</h2>
          <p>
            {c.workshop.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <p>
            <A className="btn btn-line" href={c.workshop.map}>
              Căutați adresa pe hartă
            </A>
          </p>
        </address>
</div>
    </Section>
  )
}
