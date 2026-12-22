import React from 'react'

import { getFooter } from '@/components/cmc/content'
import { A, Button, Missing } from '@/components/cmc/ui'

/** Names over public/harta.svg, in that file's 1200 x 687 space. */
const LABELS: { text: string; x: number; y: number; rotate?: number; place?: boolean; wide?: boolean }[] = [
  { text: 'Cetatea Făgărașului', x: 395, y: 232, place: true },
  { text: 'Catedrala', x: 309, y: 372, place: true },
  { text: 'Str. Mihai Viteazul', x: 430, y: 98 },
  { text: 'Bd. Unirii', x: 375, y: 482 },
  { text: 'Str. Tăbăcari', x: 745, y: 545, rotate: 23, wide: true },
  { text: 'Str. Azotului', x: 1029, y: 500, rotate: -86 },
]

const MapFigure = () => (
  <figure className="map">
    <svg viewBox="150 50 950 590"
      preserveAspectRatio="xMinYMid slice" role="img" aria-labelledby="harta-titlu">
      <title id="harta-titlu">
        Harta centrului: sediul Casei de Cultură este pe strada Mihai Viteazul, la sud-est de Cetatea
        Făgărașului și la est de Catedrală. Strada Azotului, unde este secretariatul, este mai la est.
      </title>
      <image href="/harta.svg" width="1200" height="687" />
      {LABELS.map((l) => (
        <text
          key={l.text}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
          className={l.place ? 'map__place' : l.wide ? 'map__wide' : undefined}
        >
          {l.text}
        </text>
      ))}
      <g className="map__here">
        <path d="M518 372h196v44H530l-14 10z" />
        <text x="616" y="401" textAnchor="middle">
          Casa de Cultură
        </text>
      </g>
      {/* On phones the square crop ends before strada Azotului: the sign moves inside it. */}
      <g className="map__here map__secretariat">
        <path d="M842 566h170v44H842z" />
        <text x="927" y="595" textAnchor="middle">
          Secretariat →
        </text>
      </g>
    </svg>
    <figcaption>
      <span className="map__note">
        Strada Azotului, unde este secretariatul, este mai la est, în afara acestei hărți.
      </span>
      Date hartă ©{' '}
      <A href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</A>
    </figcaption>
  </figure>
)

const mail = (email: string, subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`

export const Visit = async ({
  variant,
  heading,
  tint,
}: {
  variant: 'short' | 'full'
  heading: string
  tint?: boolean
}) => {
  const { contact } = await getFooter()
  return (
    <>
      <section className={tint ? 'section section--tint' : 'section'}>
        <div className="wrap split split--top">
          <div className="prose">
            <h2 className="heading">{heading}</h2>
            <p className="contact">
              <a href={contact.phoneHref}>{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <h3>Secretariat, acum</h3>
            <address>Str. Azotului nr. 1A (Incubatorul de afaceri), Făgăraș</address>
            <p className="map-link">
              <A href={`https://www.openstreetmap.org/search?query=${encodeURIComponent('Strada Azotului, Făgăraș')}`}>
                Strada Azotului pe hartă, fără numărul 1A
              </A>
            </p>
            <h3>Sediu, în reabilitare</h3>
            <address>Str. Mihai Viteazul nr. 1, 505200 Făgăraș, jud. Brașov</address>
            <p className="map-link">
              <A href="https://www.openstreetmap.org/way/361099033">Sediul pe hartă</A>
            </p>
            {variant === 'short' && (
              <p className="more">
                <Button link={{ label: 'Contact și program', href: '/contact' }} line />
              </p>
            )}
          </div>
          <MapFigure />
        </div>
      </section>
      {variant === 'full' && (
        <section className="section section--tint">
          <div className="wrap columns columns--ruled">
            <div>
              <h2>Program</h2>
              <p>8:00–16:00, potrivit buletinului informativ din mai 2025.</p>
              <Missing text="zilele în care este deschis secretariatul. Pentru concursul din noiembrie 2026, informațiile se dădeau de luni până vineri, între 10:00 și 14:00." />
            </div>
            <div id="audiente">
              <h2>Audiențe</h2>
              <p>
                Miercuri, 12:30–13:30, la managerul Diana Gribincea Popa. Programarea se face la{' '}
                <a href={contact.phoneHref}>{contact.phone}</a> sau prin e-mail.
              </p>
            </div>
            <div>
              <h2>Scrie-ne</h2>
              <ul>
                <li>
                  <a href={mail(contact.email, 'Înscriere la cursuri')}>Înscriere la cursuri</a>
                </li>
                <li>
                  <a href={mail(contact.email, 'Rezervare bilete')}>Rezervare bilete</a>
                </li>
                <li>
                  <a href={mail(contact.email, 'Închiriere sală')}>Închiriere sală</a>
                </li>
                <li>
                  <a href={mail(contact.email, 'Cerere de informații de interes public')}>
                    Informații de interes public
                  </a>
                </li>
                <li>
                  <A href={contact.facebook}>Facebook</A>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
