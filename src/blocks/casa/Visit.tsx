import React from 'react'

import { getFooter } from '@/components/casa/content'
import { A, Button, Missing } from '@/components/casa/ui'

/** Names over public/harta.svg, in that file's 1200 x 923 space. */
const LABELS: { text: string; x: number; y: number; rotate?: number; place?: boolean; wide?: boolean }[] = [
  { text: 'Catedrala Sf. Nicolae', x: 760, y: 390, place: true },
  { text: 'Primăria', x: 690, y: 262, place: true },
  { text: 'Str. George Coșbuc', x: 225, y: 240, rotate: 9, wide: true },
  { text: 'Bd. Grănicerilor', x: 790, y: 582, rotate: 30 },
  { text: 'Str. Mihai Eminescu', x: 330, y: 742, rotate: 21 },
]

const MapFigure = () => (
  <figure className="map" id="harta">
    <svg viewBox="100 130 1000 720" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="harta-titlu">
      <title id="harta-titlu">
        Harta centrului: Casa de Cultură este în Piața Unirii, la sud de parc, peste drum de Catedrala
        Sfântul Nicolae.
      </title>
      <image href="/harta.svg" width="1200" height="923" />
      {LABELS.map((l) => (
        <text
          key={l.text}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
          className={[l.place && 'map__place', l.wide && 'map__wide'].filter(Boolean).join(' ') || undefined}
        >
          {l.text}
        </text>
      ))}
      <g className="map__here">
        <path d="M228 508h196l18 22-18 22H228z" />
        <text x="327" y="538" textAnchor="middle">
          Casa de Cultură
        </text>
      </g>
    </svg>
    <figcaption>
      <A href="https://www.openstreetmap.org/way/655046783">Deschide harta</A>. Date ©{' '}
      <A href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</A>
    </figcaption>
  </figure>
)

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
    <section className={tint ? 'section section--tint' : 'section'}>
      <div className="wrap split split--top">
        <div className="prose">
          <h2 className="heading">{heading}</h2>
          <p className="contact">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <address>Piața Unirii nr. 7, 425200 Năsăud, județul Bistrița-Năsăud</address>
          {variant === 'short' ? (
            <p className="more">
              <Button link={{ label: 'Contact', href: '/contact' }} line />
            </p>
          ) : (
            <>
              <p>
                Noutățile apar și pe <A href={contact.facebook}>pagina de Facebook</A> a Casei de
                Cultură.
              </p>
              <h3>Program și bilete</h3>
              <Missing text="orarul instituției, locul de unde se cumpără biletele și prețurile." />
              <h3>Închirierea sălii</h3>
              <Missing text="numărul de locuri, dotările, tarifele și felul în care se face cererea." />
            </>
          )}
        </div>
        <MapFigure />
      </div>
    </section>
  )
}
