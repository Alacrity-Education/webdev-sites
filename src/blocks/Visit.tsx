import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { DAYS, weekRows } from '@/hours/dates'
import type { Point } from '@/types'
import { tel } from '@/utilities/phone'

export const Address: React.FC<{ point: Point }> = ({ point }) =>
  point.address.map((l) => (
    <span className="line" key={l}>
      {l}
    </span>
  ))

/** Front page: when to come, which number to call and where. The hour stands large, its days under it. */
export const Visit: React.FC<{ note: string; more: { label: string; href: string } }> = async ({ note, more }) => {
  const { points, contact } = await getLab()
  const p = points[0]!
  return (
    <section aria-label="Program și adresă" className="visit">
      <div className="wrap">
        <dl>
          {p.services.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              {s.hours &&
                weekRows(s.hours, s.unknown)
                  .filter((r) => r.open)
                  .map((r) => (
                    <dd key={r.from}>
                      <span className="big line">{r.text}</span>
                      {DAYS[r.from] + (r.to > r.from ? `–${DAYS[r.to]}` : '')}
                    </dd>
                  ))}
            </div>
          ))}
          <div>
            <dt>Telefon</dt>
            <dd>
              <a className="big" href={tel(contact.phone)}>
                {contact.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd className="visit-address">
              <Address point={p} />
            </dd>
          </div>
        </dl>
        <p>
          {note} <A href={more.href}>{more.label}</A>
        </p>
      </div>
    </section>
  )
}
