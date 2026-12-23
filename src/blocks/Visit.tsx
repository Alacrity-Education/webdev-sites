import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getPharmacy } from '@/data/site'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

const H: React.FC<{ level: 2 | 3; children: React.ReactNode }> = ({ level, children }) => (level === 2 ? <h2>{children}</h2> : <h3>{children}</h3>)

export const Hours: React.FC = async () => (
  <dl className="week">
    {(await getPharmacy()).hours.map((h) => (
      <div key={h.days}>
        <dt>{h.days}</dt>
        <dd>{h.time}</dd>
      </div>
    ))}
  </dl>
)

/** Hours alone, for the notices page. */
export const HoursBlock: React.FC<SectionProps & { note: string }> = ({ note, ...section }) => (
  <Section {...section}>
    <div className="narrow">
      <Hours />
      <p className="after">
        <Md>{note}</Md>
      </p>
    </div>
  </Section>
)

/** When to come, where, and how to reach the pharmacy. `full` adds fax, company data and directions. */
export const Visit: React.FC<SectionProps & { note: string; actions?: Action[]; full?: boolean }> = async ({ note, actions, full, ...section }) => {
  const p = await getPharmacy()
  const level = section.title ? 3 : 2
  return (
    <Section {...section}>
      <div className="visit">
        <div>
          <H level={level}>Program</H>
          <Hours />
          <p className="after">
            <Md>{note}</Md>
          </p>
        </div>
        <div>
          <H level={level}>Telefon</H>
          <ul className="phones">
            {p.phones.map((n) => (
              <li key={n}>
                <a href={tel(n)}>{n}</a>
              </li>
            ))}
          </ul>
          {full && <p className="after">Fax: {p.fax}</p>}
        </div>
        <div>
          <H level={level}>Adresă</H>
          <address>
            {p.address.map((l) => (
              <span className="line" key={l}>
                {l}
              </span>
            ))}
          </address>
          <p className="after">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${p.address.join(', ')}, România`)}`}>
              Traseu pe Google Maps
              <span aria-hidden="true" className="ext">
                {'⁠ ↗'}
              </span>
            </a>
          </p>
          <p className="after">
            E-mail: <a href={`mailto:${p.email}`}>{p.email}</a>
          </p>
        </div>
      </div>
      {full && (
        <dl className="facts">
          <div>
            <dt>Firma</dt>
            <dd>{p.legalName}</dd>
          </div>
          {p.registration.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {actions && (
        <div className="after">
          <Buttons actions={actions} />
        </div>
      )}
    </Section>
  )
}
