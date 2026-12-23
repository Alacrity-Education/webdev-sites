import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'

/** Phones, the prepared e-mail and the details an invoice or a contract needs. */
export const Contact: React.FC = async () => {
  const c = await getGlobal<Company>('company')
  return (
    <div className="wrap contact">
      <section>
        <h2>Telefon</h2>
        {c.phones.map((p) => (
          <p className="big" key={p}>
            <a href={tel(p)}>{p}</a>
          </p>
        ))}
        <h2>E-mail</h2>
        <p className="big">
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
        <p>{joined('Butonul deschide un e-mail cu câteva rubrici de completat: ce vă trebuie, localitatea, cantitatea.')}</p>
        <p className="actions">
          <A className="btn" href={c.request.href}>
            {c.request.label}
          </A>
        </p>
      </section>
      <section className="card">
        <h2>Datele firmei</h2>
        <dl>
          {[
            ['Denumire', c.legalName],
            ['Adresă', c.address],
            ['Cod fiscal', c.taxCode],
            ['Registrul comerțului', c.register],
            ['Capital social', c.capital],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{joined(v!)}</dd>
            </div>
          ))}
        </dl>
        <p>{joined('Sunați înainte să veniți.')}</p>
      </section>
    </div>
  )
}
