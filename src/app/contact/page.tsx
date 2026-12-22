import type { Metadata } from 'next'
import React from 'react'
import { Address, Hours, MapLink, Missing, PageHead, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Contact și cariere',
  description: 'Automobile Viena, DN1–E60 nr. 1A, Gilău, județul Cluj. Telefon 0264 403 112, tractări non-stop 0740 256 484.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap split block">
        <div>
          <dl className="contact">
            <dt>Tractări auto, non-stop</dt>
            <dd><Tel to={company.towing} /></dd>
            <dt>Telefon</dt>
            <dd><Tel to={company.office} /></dd>
            <dt>Mobil</dt>
            <dd><Tel to={company.towing} />, <Tel to={company.mobile} /></dd>
            <dt>Fax</dt>
            <dd className="nb">{company.fax}</dd>
            <dt>E-mail</dt>
            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            <dt>Adresa</dt>
            <dd>
              <Address />
              <a href="/tractari-auto#drum">Cum ajungeți</a>
              <br />
              <MapLink className="" />
            </dd>
          </dl>
          <h2>Program</h2>
          <Hours />
        </div>
        <figure>
          <Photo name="atelier-fata" sizes="(min-width: 900px) 560px, 100vw" />
          <figcaption>
            Atelierul din Gilău, 2012. Pentru tractări, folosiți numărul din pagină, nu pe cel de pe clădire.
          </figcaption>
        </figure>
      </section>
      <section className="tint" id="cariere">
        <div className="wrap block">
          <h2>Cariere</h2>
          <p>Pe site-ul firmei sunt anunțate trei posturi:</p>
          <ul className="dots">
            <li>1 mecanic auto</li>
            <li>1 tinichigiu auto</li>
            <li>1 vopsitor auto</li>
          </ul>
          <p>
            Pentru informații, scrieți la <a href={`mailto:${company.email}`}>{company.email}</a> sau sunați la{' '}
            <Tel to={company.office} />, <Tel to={company.towing} /> ori <Tel to={company.mobile} />.
          </p>
          <Missing>data anunțului. Întrebați dacă posturile mai sunt libere.</Missing>
        </div>
      </section>
    </>
  )
}
