import React from 'react'

import { getFooter, type LinkItem, type Place } from '@/components/casa/content'
import { A, Button, Missing, nb } from '@/components/casa/ui'

const PlaceCard: React.FC<{ place: Place; link?: LinkItem }> = ({ place: p, link }) => (
  <div>
    <h2>{p.name}</h2>
    <dl>
      <div>
        <dt>Adresa</dt>
        <dd>
          {nb(p.address)}
          <br />
          <A href={p.map}>Pe hartă</A>
        </dd>
      </div>
      <div>
        <dt>Program</dt>
        <dd>
          {p.hours.map((h) => (
            <span key={h}>{nb(h)}</span>
          ))}
        </dd>
      </div>
      <div>
        <dt>Contact</dt>
        <dd>
          <a href={p.phoneHref}>{p.phone}</a>
          <br />
          <a href={`mailto:${p.email}`}>{p.email}</a>
          {p.phoneNote && <span className="small">{nb(p.phoneNote)}</span>}
        </dd>
      </div>
    </dl>
    {link && (
      <p>
        <Button link={link} line />
      </p>
    )}
  </div>
)

/** The two addresses side by side, each with its own hours and phone, or only the cinema's. */
export const Places = async ({ only, missing }: { only?: 'cinema'; missing?: string }) => {
  const { house, cinema } = await getFooter()
  return (
    <section className="places" aria-label="Adrese, program și telefoane">
      <div className={only ? 'wrap places--one' : 'wrap'}>
        {only ? (
          <PlaceCard place={{ ...cinema, name: 'Adresă și program' }} />
        ) : (
          <>
            <PlaceCard place={house} link={{ label: 'Scrie-ne', href: `mailto:${house.email}` }} />
            <PlaceCard
              place={cinema}
              link={{ label: 'Programul filmelor', href: cinema.programme }}
            />
          </>
        )}
        <Missing text={missing} />
      </div>
    </section>
  )
}

/** Names over public/harta.svg, in that file's 1200 x 689 space. */
const LABELS: { text: string; x: number; y: number; rotate?: number; wide?: boolean }[] = [
  { text: 'Str. Alexandru Giugaru', x: 432, y: 262, rotate: -5 },
  { text: 'Parcul Cuza-Vodă', x: 262, y: 176 },
  { text: 'Str. 1 Decembrie 1918', x: 186, y: 462, rotate: 2, wide: true },
  { text: 'Str. Al. I. Cuza', x: 455, y: 538, rotate: 21 },
  { text: 'Piața', x: 832, y: 158 },
]

export const Visit = async ({
  heading,
  link,
  tint,
}: {
  heading: string
  link?: LinkItem
  tint?: boolean
}) => (
  <section className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      <h2 className="heading">{heading}</h2>
      <figure className="map">
        <svg
          viewBox="60 60 960 600"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-labelledby="harta-titlu"
        >
          <title id="harta-titlu">
            Harta centrului: Casa de Cultură este pe strada Alexandru Giugaru, lângă Parcul
            Cuza-Vodă. Strada General Teleman, unde este Cinema Dacia, este mai la est, la câteva
            străzi distanță.
          </title>
          <image href="/harta.svg" width="1200" height="689" />
          {LABELS.map((l) => (
            <text
              key={l.text}
              x={l.x}
              y={l.y}
              textAnchor="middle"
              transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
              className={l.wide ? 'map__wide' : undefined}
            >
              {l.text}
            </text>
          ))}
          <g className="map__here">
            <path d="M236 350h240v50H236zM356 337l11 14h-22z" />
            <text x="356" y="384" textAnchor="middle">
              Casa de Cultură
            </text>
          </g>
          <g className="map__here">
            <path d="M586 514h210v78H586zM812 553l-17 11v-22z" />
            <text x="691" y="547" textAnchor="middle">
              Cinema Dacia
            </text>
            <text x="691" y="576" textAnchor="middle" className="map__small">
              str. Teleman 15
            </text>
          </g>
        </svg>
        <figcaption>
          Strada General Teleman este colorată în galben; poziția exactă a numărului 15 nu apare pe
          hartă. Date hartă ©{' '}
          <A href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</A>
        </figcaption>
      </figure>
      {link && (
        <p className="more">
          <Button link={link} line />
        </p>
      )}
    </div>
  </section>
)
