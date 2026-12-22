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
        {[c.workshop, c.office].map((p) => (
          <address className="stack" key={p.title}>
            <h2>{p.title}</h2>
            <p>
              {p.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
            {'map' in p && (
              <p>
                <A className="btn btn-line" href={(p as typeof c.workshop).map}>
                  Căutați adresa pe hartă
                </A>
              </p>
            )}
          </address>
        ))}
      </div>
    </Section>
  )
}
