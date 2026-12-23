import type { Metadata } from 'next'
import React from 'react'
import { Address, Mail, Out, PageHead, Photo, Tel } from '@/components/Bits'
import { emails, phones, places, works } from '@/site/company'

export const metadata: Metadata = {
  title: 'Service auto în Bistrița',
  description: 'Reparații mecanice și electrice, climă auto, diagnoză, teste și reglaje. Str. Lucian Blaga nr. 17A, telefon 0753 109 374.',
}

const List = ({ items }: { items: string[] }) => (
  <ul className="list">
    {items.map((w) => (
      <li key={w}>{w}</li>
    ))}
  </ul>
)

export default function Service() {
  return (
    <>
      <PageHead title="Service auto">
        <p>Reparații, climă auto, diagnoză și reglaje, pe Str. Lucian Blaga.</p>
        <div className="buttons">
          <Tel className="button" to={phones.service}>
            Service:{' '}
          </Tel>
        </div>
      </PageHead>
      <section className="wrap split first">
        <div className="works">
          <div>
            <h2>Reparații și climă</h2>
            <List items={works.repairs} />
          </div>
          <div>
            <h2>Teste și reglaje</h2>
            <List items={works.checks} />
          </div>
          <p>
            La aceeași adresă se face și <a href="/itp">inspecția tehnică periodică</a>.
          </p>
        </div>
        <figure>
          <Photo name="side" />
          <figcaption>Clădirea, în ianuarie 2014</figcaption>
        </figure>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Program și telefoane</h2>
          <dl className="facts wide">
            <dt>Adresa</dt>
            <dd>
              <Address of="service" />
              <Out href={places.service.map}>Vedeți pe Google Maps</Out>
            </dd>
            <dt>Program</dt>
            <dd>
              Luni–vineri, <span className="nb">{places.service.hours}</span>
              <small>Sunați înainte, mai ales în preajma sărbătorilor.</small>
            </dd>
            <dt>Telefon service</dt>
            <dd>
              <Tel to={phones.service} />
            </dd>
            <dt>Mobil</dt>
            <dd>
              {phones.serviceMobile.map((p) => (
                <Tel key={p.show} to={p} />
              ))}
            </dd>
            <dt>Telefon și fax</dt>
            <dd>
              <Tel to={phones.serviceFax} />
            </dd>
            <dt>E-⁠mail</dt>
            <dd>
              <Mail to={emails.service} />
            </dd>
          </dl>
        </div>
      </section>
    </>
  )
}
