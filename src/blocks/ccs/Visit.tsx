import React from 'react'

import { getGlobal, type FooterData } from '@/components/ccs/content'
import { A, Missing } from '@/components/ccs/ui'

/** Street names over public/harta-ccs.svg, in that file's 1000 x 718 space. */
const LABELS: { text: string; x: number; y: number; rotate?: number; strong?: boolean }[] = [
  { text: 'Bd. Carol I', x: 293, y: 118, rotate: 60 },
  { text: 'Str. Păcurari', x: 250, y: 368, rotate: 11 },
  { text: 'Str. Vasile Conta', x: 566, y: 372, rotate: 23 },
  { text: 'Str. Lascăr Catargiu', x: 630, y: 152, rotate: 71 },
  { text: 'Stația Piața Mihai Eminescu', x: 470, y: 562, strong: true },
]

const MapFigure = () => (
  <figure className="map">
    <svg
      viewBox="130 60 740 560"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-labelledby="harta-titlu"
    >
      <title id="harta-titlu">
        Harta zonei: Casa de Cultură a Studenților este pe strada Vasile Conta, la nord-est de Piața
        Mihai Eminescu și la est de Bulevardul Carol I.
      </title>
      <image href="/harta-ccs.svg" width="1000" height="718" />
      {LABELS.map((l) => (
        <text
          key={l.text}
          x={l.x}
          y={l.y}
          transform={l.rotate ? `rotate(${l.rotate} ${l.x} ${l.y})` : undefined}
          className={l.strong ? 'map__stop' : undefined}
          textAnchor={l.strong ? 'middle' : undefined}
        >
          {l.text}
        </text>
      ))}
      <g className="map__here">
        <rect x="404" y="172" width="212" height="70" />
        <text x="420" y="201">
          Casa de Cultură
        </text>
        <text x="420" y="227">
          a Studenților
        </text>
      </g>
    </svg>
    <figcaption>
      Date hartă ©{' '}
      <a href="https://www.openstreetmap.org/copyright" rel="noopener">
        contribuitorii OpenStreetMap
      </a>
    </figcaption>
  </figure>
)

export const Visit = async ({
  variant,
  heading,
}: {
  variant: 'short' | 'full'
  heading: string
}) => {
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <section className="section wrap visit">
      <div className="visit__text">
        <h2 className="display">{heading}</h2>
        <address>
          <p className="visit__big">
            Str. Vasile Conta nr. 30
            <br />
            700106 Iași
          </p>
          <p className="visit__big">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </address>
        <p>
          Stația de tramvai și autobuz Piața Mihai Eminescu este la câteva minute de mers pe jos.
        </p>
        <p className="more">
          <a
            href="https://www.openstreetmap.org/directions?to=47.1702%2C27.5771#map=17/47.1702/27.5771"
            rel="noopener"
          >
            Calculează traseul
          </a>
        </p>
        {variant === 'short' && (
          <p className="more">
            <A href="/contact">Contact și audiențe</A>
          </p>
        )}
      </div>
      <MapFigure />
      {variant === 'full' && (
        <div className="visit__more">
          <section>
            <h3>Alte căi de contact</h3>
            <p>
              Al doilea număr publicat este <a href="tel:+40232276240">0232 276 240</a>; în antetul
              documentelor instituției apare ca fax.
            </p>
            <p>Petițiile se trimit la {contact.email}.</p>
            <p>
              <a href={contact.facebook} rel="noopener">
                Facebook CCS Iași
              </a>
            </p>
          </section>
          <section id="audiente">
            <h3>Audiențe</h3>
            <dl>
              <dt>Director</dt>
              <dd>marți, 10:00–13:00</dd>
              <dt>Director adjunct</dt>
              <dd>joi, 11:00–14:00</dd>
            </dl>
            <p>Programarea se face la 0232 410 615 sau la {contact.email}.</p>
          </section>
          <section>
            <h3>Program</h3>
            <Missing>Programul de lucru cu publicul nu este publicat pe site-ul oficial.</Missing>
            <Missing>
              Numele directorului: pagina „Conducerea CCS”, pagina „Program audiență” și anunțurile
              din vara lui 2026 indică persoane diferite.
            </Missing>
          </section>
        </div>
      )}
    </section>
  )
}
