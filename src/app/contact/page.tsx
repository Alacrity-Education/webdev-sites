import type { Metadata } from 'next'
import React from 'react'
import { Address, ContactNote, Mail, MapLink, Missing, PageHead, Photo, Tel } from '@/components/Bits'
import { company, official } from '@/site/company'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Mirfo SRL, str. Crinului nr. 15, 605200 Comănești, județul Bacău. Telefon/fax 0234 374 594, e-mail info@mirfo.ro.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Contact">
        <p>Pentru detalii, lămuriri și întrebări despre utilaje și piese de schimb sau pentru consultanță în domeniu.</p>
      </PageHead>
      <section className="wrap block split">
        <div>
          <dl className="contact">
            <dt>Telefon/fax</dt>
            <dd className="big">
              <Tel />
            </dd>
            <dt>E-mail</dt>
            <dd className="big">
              <Mail />
            </dd>
            <dt>Adresă</dt>
            <dd>
              {company.name}
              <Address />
              <MapLink />
              <p className="source">Harta arată zona industrială. Pentru intrare, întrebați la telefon.</p>
            </dd>
            <dt>Persoane de contact</dt>
            {company.contacts.map((c) => (
              <dd key={c.name}>
                {c.name}, {c.role}
              </dd>
            ))}
            <dd>
              <a href={`${official}contact.html`}>Telefoanele lor mobile, pe site-ul oficial</a>
            </dd>
          </dl>
          <ContactNote />
          <Missing>programul de lucru.</Missing>
        </div>
        <figure>
          <Photo first id="8" />
          <figcaption>Concasor conic montat într-o stație</figcaption>
        </figure>
      </section>
    </>
  )
}
