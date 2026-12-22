import React from 'react'

import { getFooter } from '@/components/site/content'
import { A, Button, Missing, nb, tel } from '@/components/site/ui'

/** Names over public/harta.svg, in that file's 1200 x 763 space. */
const LABELS: { text: string; x: number; y: number; rotate?: number; className?: string }[] = [
  { text: 'Str. 1 Decembrie 1918', x: 566, y: 574, rotate: 83, className: 'map__long' },
  { text: 'Str. Republicii', x: 990, y: 444 },
  { text: 'Str. Elena Doamna', x: 392, y: 472, rotate: -4, className: 'map__wide' },
  { text: 'Catedrala', x: 712, y: 560 },
  { text: 'Parcul „Al. I. Cuza”', x: 860, y: 620 },
  { text: 'Primăria', x: 440, y: 640 },
]

const Sign: React.FC<{ x: number; y: number; width: number; text: string }> = ({
  x,
  y,
  width,
  text,
}) => (
  <g className="map__here">
    <path d={`M${x - width / 2} ${y - 48}h${width}v40H${x + 9}l-9 10-9-10H${x - width / 2}z`} />
    <text x={x} y={y - 20} textAnchor="middle">
      {text}
    </text>
  </g>
)

const MapFigure = () => (
  <figure className="map">
    <svg viewBox="300 160 800 530" role="img" aria-labelledby="harta-titlu">
      <title id="harta-titlu">
        Harta centrului: Casa de Cultură este pe strada 1 Decembrie 1918, la nord de Primărie. Sala
        „Ion Petrovici” este la est, pe strada Republicii, lângă Catedrală și Parcul Al. I. Cuza.
      </title>
      <image href="/harta.svg" width="1200" height="763" />
      {LABELS.map((l) => (
        <text
          key={l.text}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
          className={l.className}
        >
          {l.text}
        </text>
      ))}
      <Sign x={440} y={346} width={196} text="Casa de Cultură" />
      <Sign x={830} y={322} width={236} text="Sala „Ion Petrovici”" />
    </svg>
    <figcaption>
      Date hartă ©{' '}
      <A href="https://www.openstreetmap.org/copyright">contribuitorii OpenStreetMap</A>
    </figcaption>
  </figure>
)

/** Address, phones and map; `short` is the home page version. */
export const Visit = async ({
  heading,
  tint,
  short,
}: {
  heading: string
  tint?: boolean
  short?: boolean
}) => {
  const { contact } = await getFooter()
  const mail = (address: string) => <a href={`mailto:${address}`}>{address}</a>
  return (
    <section className={tint ? 'section section--tint' : 'section'}>
      <div className="wrap split split--top">
        <div>
          <h2 className="heading">{heading}</h2>
          <dl className="rows rows--narrow">
            <div>
              <dt>Adresa</dt>
              <dd>
                {nb('Str. 1 Decembrie 1918, nr. 62, 805300 Tecuci, județul Galați')}
                <span>
                  <A href="https://www.openstreetmap.org/way/247439547">Deschide harta</A>
                </span>
              </dd>
            </div>
            <div>
              <dt>Secretariat</dt>
              <dd>
                <a className="contact" href={tel(contact.secretariat)}>
                  {contact.secretariat}
                </a>
                <span>Program: 08:00–15:45</span>
                {!short && (
                  <span>{nb('Numărul și programul sunt din anunțul din 20 septembrie 2026.')}</span>
                )}
              </dd>
            </div>
            {!short && (
              <div>
                <dt>Alt telefon</dt>
                <dd>
                  <a href={tel(contact.phone)}>{contact.phone}</a>
                  <span>Numărul din pagina oficială de contact</span>
                </dd>
              </div>
            )}
            <div>
              <dt>E-mail</dt>
              <dd>
                {mail(contact.email)}
                {!short && <span>{mail(contact.emailCity)}</span>}
              </dd>
            </div>
            <div>
              <dt>Festivaluri</dt>
              <dd>{mail(contact.emailFestival)}</dd>
            </div>
            {!short && (
              <>
                <div>
                  <dt>Pe internet</dt>
                  <dd>
                    <A href={contact.facebook}>Facebook</A>
                    <span>
                      <A href={contact.youtube}>YouTube</A>
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>CUI</dt>
                  <dd>4973562</dd>
                </div>
              </>
            )}
          </dl>
          {short ? (
            <p className="more">
              <Button link={{ label: 'Contact și săli', href: '/contact' }} line />
            </p>
          ) : (
            <Missing text="zilele în care este deschis secretariatul, programul pentru public și programul de audiențe." />
          )}
        </div>
        <MapFigure />
      </div>
    </section>
  )
}
