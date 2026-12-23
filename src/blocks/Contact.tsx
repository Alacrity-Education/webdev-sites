import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'

/** Everything the firm publishes to be reached by. */
export const Contact: React.FC = async () => {
  const c = await getGlobal<Company>('company')
  return (
    <div className="wrap contact">
      <dl>
        <div>
          <dt>Telefon</dt>
          {c.phones.map((p) => (
            <dd className="big" key={p}>
              <a href={tel(p)}>{p}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>E-mail</dt>
          <dd className="big">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Firma</dt>
          <dd>{c.legalName}</dd>
          <dd>{c.town}</dd>
        </div>
      </dl>
      <div className="form-card">
        <h2>Formularul firmei</h2>
        <p>{joined('Alegeți dacă doriți răspunsul prin e-mail sau prin telefon. Formularul cere numele, adresa de e-mail și numărul de telefon; mesajul este opțional.')}</p>
        <p className="actions">
          <A className="btn" href={c.form}>
            Deschideți formularul
          </A>
        </p>
      </div>
    </div>
  )
}
