import React from 'react'
import { Address, ContactNote, Mail, MapLink, Photo, Tel } from '@/components/Bits'
import type { PhotoId } from '@/site/photos'

const lines: { photo: PhotoId; title: string; href: string; text: string }[] = [
  {
    photo: '5',
    title: 'Stații de concasare-sortare',
    href: '/utilaje-si-echipamente#statii',
    text: 'Proiectare și execuție de stații și de sisteme de transport al materialelor.',
  },
  {
    photo: '8',
    title: 'Utilaje noi și second-hand',
    href: '/utilaje-si-echipamente#utilaje',
    text: 'Concasoare, ciururi vibrante, spălătoare de nisip și pietriș, alimentatoare, benzi transportoare.',
  },
  {
    photo: 'e5',
    title: 'Piese de schimb și de uzură',
    href: '/piese-de-schimb-si-de-uzura',
    text: 'Pentru concasoare conice, cu fălci și cu impact, cu ax orizontal sau vertical.',
  },
  {
    photo: 'service',
    title: 'Montaj și service',
    href: '/service',
    text: 'Montaj, reparații capitale și accidentale, asistență tehnică, consultanță de specialitate.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Utilaje de balastieră și carieră</h1>
            <p>Stații de concasare-sortare, utilaje noi și second-hand, piese și service. Comănești, județul Bacău.</p>
            <div className="buttons">
              <Tel className="button">Sunați: </Tel>
              <a className="button plain" href="/utilaje-si-echipamente">
                Vedeți utilajele
              </a>
            </div>
          </div>
          <Photo first id="4" />
        </div>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Ce face Mirfo</h2>
          <ul className="cards four">
            {lines.map((l) => (
              <li key={l.href}>
                <h3>
                  <a href={l.href}>{l.title}</a>
                </h3>
                <Photo id={l.photo} />
                <p>{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap block split">
        <div>
          <h2>Despre firmă</h2>
          <blockquote>
            <p>„Țelul nostru este de a construi sisteme eficiente, moderne, competitive și cu un consum redus de energie.”</p>
          </blockquote>
          <p>
            Mirfo a luat naștere într-un moment de dezvoltare a pieței echipamentelor de construcții, cu o experiență de
            peste 10 ani în domeniul utilajelor pentru balastieră și carieră. Firma lucrează cu sprijinul mai multor firme
            de renume internațional.
          </p>
          <p className="source">După prezentarea de pe site-ul firmei, marcat {'©\u00a02010'}.</p>
        </div>
        <figure>
          <Photo id="1" />
          <figcaption>Model 3D al unei stații cu benzi transportoare</figcaption>
        </figure>
      </section>

      <section className="paint">
        <div className="wrap facts">
          <h2>Contact</h2>
          <div>
            <h3>Telefon/fax și e-mail</h3>
            <p className="big">
              <Tel />
            </p>
            <p>
              <Mail />
            </p>
          </div>
          <div>
            <h3>Adresă</h3>
            <Address />
            <p>
              <MapLink />
            </p>
          </div>
          <ContactNote />
        </div>
      </section>
    </>
  )
}
