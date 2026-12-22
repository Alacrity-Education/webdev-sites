import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'

export async function ContactDetails({ mail, map }: { mail: { title: string; text: string; points: string[]; subject: string }; map: string }) {
  const c = await getCompany()
  return (
    <section className="wrap contact">
      <div>
        <dl className="contact-list">
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {c.street}
              <br />
              {c.city}
            </dd>
            <dd className="more">
              <A href={map}>Căutați adresa în Google Maps</A>
            </dd>
          </div>
          <div>
            <dt>Telefon</dt>
            <dd className="todo">De completat de studio</dd>
          </div>
          <div>
            <dt>Program</dt>
            <dd className="todo">De completat de studio</dd>
          </div>
        </dl>
        <p className="source">
          Adresa și e-mailul sunt cele de pe <A href={c.contactPage}>pagina de contact a studioului</A>, citită la 22 decembrie 2026. Înainte de o vizită, întrebați prin e-mail.
        </p>
      </div>
      <div className="stack">
        <h2>{mail.title}</h2>
        <p>{mail.text}</p>
        <ul className="bullets">
          {mail.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="actions">
          <a className="btn" href={`mailto:${c.email}?subject=${encodeURIComponent(mail.subject)}`}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
