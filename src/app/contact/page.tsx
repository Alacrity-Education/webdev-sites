import type { Metadata } from 'next'
import React from 'react'
import { Address, Map, Missing, PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'MSA Motors, Str. Chimiștilor nr. 2, Timișoara. Programări: 0723 618 288 și 0723 260 184. E-mail: msamotors@yahoo.com.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact">
        <p>Sunați pentru programare înainte să veniți.</p>
      </PageHead>
      <section className="wrap block place">
        <dl className="contact">
          <dt>Telefon</dt>
          {company.phones.map((p) => (
            <dd className="big" key={p.show}>
              <Tel to={p} />
            </dd>
          ))}
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </dd>
          <dt>Adresa</dt>
          <dd>
            <Address />
            <a href={company.map}>Deschideți în Google Maps</a>
          </dd>
          <dt>Facebook</dt>
          <dd>
            <a href={company.facebook}>facebook.com/msamotors</a>
          </dd>
          <dt>Program</dt>
          <dd className="plain">
            <Missing>zilele și orele de lucru. Până atunci, întrebați la telefon.</Missing>
          </dd>
        </dl>
        <Map />
      </section>
    </>
  )
}
