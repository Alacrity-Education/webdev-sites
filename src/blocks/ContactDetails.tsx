import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'

export async function ContactDetails({
  map,
  form,
  services,
}: {
  map: string
  form: string
  services: string[]
}) {
  const c = await getCompany()
  return (
    <section className="wrap contact">
      <dl className="contact-list">
        <div>
          <dt>Telefon și fax</dt>
          <dd>
            <a className="nowrap" href={`tel:${c.phoneHref}`}>
              {c.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresa</dt>
          <dd>
            {c.street}
            <br />
            {c.city}
          </dd>
          <dd className="more">
            <A href={map}>Caută adresa în Google Maps</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd className="more">
            <span className="todo">De completat de birou.</span> Sunați înainte de a veni.
          </dd>
        </div>
        <div>
          <dt>Date de firmă</dt>
          <dd className="more">
            <span className="todo">denumire juridică, CUI, nr. registrul comerțului</span>
          </dd>
        </div>
      </dl>
      <div className="stack">
        <h2>Cum cereți o ofertă</h2>
        <p>
          Sunați la{' '}
          <a className="nowrap" href={`tel:${c.phoneHref}`}>
            {c.phone}
          </a>
          , scrieți la <a href={`mailto:${c.email}`}>{c.email}</a> sau folosiți{' '}
          <A href={form}>formularul de contact Morphosis</A>.
        </p>
        <h3>Pentru ce ne puteți scrie</h3>
        <ul className="bullets">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
