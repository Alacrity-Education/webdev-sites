import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'

/** Everything the firm publishes to be reached by, and what helps it give an estimate. */
export const Contact: React.FC<{ askTitle: string; ask: string[] }> = async ({ askTitle, ask }) => {
  const c = await getGlobal<Company>('company')
  return (
    <div className="wrap contact">
      <dl>
        {c.phones.map((p) => (
          <div key={p.number}>
            <dt>{p.label}</dt>
            <dd className="big">
              <a href={tel(p.number)}>{p.number}</a>
            </dd>
          </div>
        ))}
        <div>
          <dt>{joined('E-mail')}</dt>
          <dd className="big">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Firma</dt>
          <dd>{c.legalName}</dd>
          <dd>{c.area}</dd>
        </div>
      </dl>
      <div className="ask">
        <h2>{askTitle}</h2>
        <ul className="bullets">
          {ask.map((a) => (
            <li key={a}>{joined(a)}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
