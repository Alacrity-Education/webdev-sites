import React from 'react'
import { A, joined } from '@/components/Md'
import { getCompany } from '@/data/site'

/** Phones, e-mail and address, large; the firm's registration data beside them. */
export async function Contact({ registry }: { registry: { label: string; value: string }[] }) {
  const c = await getCompany()
  return (
    <section className="band">
      <div className="wrap contact">
        <div>
          <h2>Telefon și e-mail</h2>
          <dl className="contact-ways">
            <div>
              <dt>Telefon și fax</dt>
              <dd><a href={c.phone.href}>{c.phone.label}</a></dd>
            </div>
            <div>
              <dt>Mobil</dt>
              <dd><a href={c.mobile.href}>{c.mobile.label}</a></dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
            </div>
          </dl>
        </div>
        <div>
          <h2>Adresa</h2>
          <address>
            {c.name}
            <br />
            {joined(c.street)}
            <br />
            {c.town}
          </address>
          <p><A href={c.map}>Căutați adresa pe Google Maps</A></p>
          <h2>Datele firmei</h2>
          <dl className="registry">
            {registry.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
