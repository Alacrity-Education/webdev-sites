'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Service } from '@/types'
import { count } from '@/utilities/text'

/** Services filtered by who they are for and by field. The categories are those of the official catalogue. */
export const CatalogSearch: React.FC<{ services: Service[]; beneficiaries: string[]; domains: string[] }> = ({ services, beneficiaries, domains }) => {
  const [who, setWho] = useState('')
  const [what, setWhat] = useState('')
  const found = services.filter((s) => (!who || s.beneficiaries.includes(who)) && (!what || s.domains.includes(what)))
  const n = (key: 'beneficiaries' | 'domains', c: string) => services.filter((s) => s[key].includes(c)).length

  return (
    <>
      <form className="filters" onSubmit={(e) => e.preventDefault()} role="search">
        <div className="field field-wide">
          <label htmlFor="c-who">Pentru cine?</label>
          <select id="c-who" onChange={(e) => setWho(e.target.value)} value={who}>
            <option value="">Toți beneficiarii</option>
            {beneficiaries.map((b) => (
              <option key={b} value={b}>
                {b} ({n('beneficiaries', b)})
              </option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="c-what">Ce fel de serviciu?</label>
          <select id="c-what" onChange={(e) => setWhat(e.target.value)} value={what}>
            <option value="">Toate domeniile</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d} ({n('domains', d)})
              </option>
            ))}
          </select>
        </div>
        {(who || what) && (
          <button
            className="btn btn-line"
            onClick={() => {
              setWho('')
              setWhat('')
            }}
            type="button"
          >
            Șterge filtrele
          </button>
        )}
      </form>
      <div aria-live="polite" className="result-count">
        {found.length ? (
          <strong>{count(found.length, 'fișă', 'fișe')}</strong>
        ) : (
          <p>
            <strong>Nicio fișă în această categorie încă.</strong> Caută după localitate printre <Link href="/membrii-fonss">membrii FONSS</Link> sau
            sună la federație: <a href="tel:+40740513864">0740 513 864</a>.
          </p>
        )}
      </div>
      {found.map((s) => (
        <article className="service" key={s.id}>
          <header>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={s.organisation.logo.height} src={s.organisation.logo.url} width={s.organisation.logo.width} />
            <div>
              <h2>{s.organisation.name}</h2>
              <p>{s.address}</p>
              <p>
                <a href={`tel:+4${s.phone.replaceAll(' ', '')}`}>{s.phone}</a>
              </p>
            </div>
          </header>
          <div className="service-body">
            <div>
              <h3>Servicii</h3>
              <ul className="bullets">
                {s.services.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <dl>
              <dt>Beneficiari</dt>
              <dd>{s.beneficiaries.join(', ')}</dd>
              <dt>Domenii</dt>
              <dd>{s.domains.join(', ')}</dd>
              <dt>Acreditare</dt>
              <dd>{s.accreditation}</dd>
              <dt>Înființată</dt>
              <dd>{s.founded}</dd>
              <dt>Fișă din</dt>
              <dd>
                {s.updated}, <a href={s.official}>vezi originalul</a>
              </dd>
            </dl>
          </div>
          <p className="note">Datele sunt din {s.updated}. Sună înainte, ca să afli ce servicii sunt disponibile acum.</p>
        </article>
      ))}
    </>
  )
}
