import type { Metadata } from 'next'
import React from 'react'
import { Address, Emails, MapLink, Missing, PageHead, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Mancar Motors, Str. Alexandru Alexandridi nr. 2, Zona Baba Novac, Constanța. Telefon 0241 619 126 și 0722 273 336.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap split block at-top">
        <div>
          <h2>Telefon</h2>
          <ul className="big">
            <li><Tel to={company.office} /></li>
            <li><Tel to={company.mobile} /></li>
          </ul>
          <h2>Adresa</h2>
          <Address />
          <MapLink />
          <h2>Program</h2>
          <Missing>programul atelierului și al stației ITP, și punctul exact pe hartă. Sunați înainte să veniți.</Missing>
          <h2>E-mail și fax</h2>
          <ul className="lines">
            <Emails />
            {company.fax.map((f) => (
              <li key={f}>Fax: <span className="nb">{f}</span></li>
            ))}
          </ul>
          <p>
            Puteți trimite un mesaj și prin{' '}
            <a href="http://mancarmotors.ro/contact.html">formularul de pe site-ul oficial</a>.
          </p>
        </div>
        <figure className="tall">
          <Photo eager name="totem" sizes="(min-width: 900px) 450px, 100vw" />
          <figcaption>Panoul firmei de la drum. Fotografie fără dată.</figcaption>
        </figure>
      </section>
    </>
  )
}
