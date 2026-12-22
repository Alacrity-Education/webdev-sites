import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'

/** Front page: when to come, where, and which number to call. Read from the first collection point. */
export const Visit: React.FC<{ note: string; more: { label: string; href: string } }> = async ({ note, more }) => {
  const { points } = await getLab()
  const p = points[0]!
  return (
    <section aria-label="Program și adresă" className="visit">
      <div className="wrap">
        <dl>
          {p.services.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd className="big">{s.time ?? <A href={more.href}>vedeți programul</A>}</dd>
            </div>
          ))}
          <div>
            <dt>Telefon</dt>
            <dd className="big">
              <a href={tel(p.phone)}>{p.phone}</a>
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
        </dl>
        <p>
          {note} <A href={more.href}>{more.label}</A>
        </p>
      </div>
    </section>
  )
}
