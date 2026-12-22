import type { Metadata } from 'next'
import React from 'react'
import { Ask, Missing, PageHead, Photo } from '@/components/Bits'
import { components, control } from '@/site/company'
import { photos, type PhotoId } from '@/site/photos'

export const metadata: Metadata = {
  title: 'Utilaje și echipamente',
  description:
    'Stații de concasare-sortare, concasoare, ciururi vibrante, spălătoare de nisip și pietriș, alimentatoare, benzi transportoare, componente și echipamente de control al procesului.',
}

const machines: { photo: PhotoId; title: string }[] = [
  { photo: 'e3', title: 'Concasoare' },
  { photo: '0', title: 'Ciururi vibrante și echipamente de sortare, fixe și mobile' },
  { photo: '7', title: 'Spălătoare de nisip și pietriș' },
  { photo: '4', title: 'Alimentatoare' },
  { photo: '3', title: 'Benzi transportoare' },
]
const more: PhotoId[] = ['2', '5', '8', 'e0', 'e2', 'e5', 'e6', 'e7', 'e8']

export default function Page() {
  return (
    <>
      <PageHead title="Utilaje și echipamente">
        <p>De la stații întregi de concasare-sortare până la componentele utilajelor și controlul procesului.</p>
      </PageHead>

      <section className="wrap block split" id="statii">
        <div>
          <h2>Stații de concasare-sortare</h2>
          <p>
            Mirfo proiectează și execută stații de concasare-sortare și sisteme de transport al materialelor. Firma asigură
            și montajul.
          </p>
        </div>
        <figure>
          <Photo first id="9" />
          <figcaption>{photos['9']}</figcaption>
        </figure>
      </section>

      <section className="tint" id="utilaje">
        <div className="wrap block">
          <h2>Utilaje noi și second-hand</h2>
          <ul className="cards three">
            {machines.map((m) => (
              <li key={m.title}>
                <h3>{m.title}</h3>
                <Photo id={m.photo} />
              </li>
            ))}
            <li className="gap">
              <Missing>
                modelele disponibile, capacitățile, fișele tehnice și lista utilajelor second-hand. Până atunci, cereți-le la
                telefon.
              </Missing>
            </li>
          </ul>
        </div>
      </section>

      <section className="wrap block split" id="componente">
        <div>
          <h2>Componente</h2>
          <p>Pentru utilajele de mai sus, firma livrează și componente, printre care:</p>
          <ul className="dots two">
            {components.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p>
            <a href="/piese-de-schimb-si-de-uzura">Piese de schimb și de uzură pentru concasoare</a>
          </p>
        </div>
        <figure>
          <Photo id="e1" />
          <figcaption>Motor vibrator montat pe un utilaj</figcaption>
        </figure>
      </section>

      <section className="wrap block split" id="control">
        <div>
          <h2>Echipamente de control al procesului</h2>
          <ul className="dots two">
            {control.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p>Firma oferă și sisteme complete computerizate de control și monitorizare a procesului.</p>
        </div>
        <figure>
          <Photo id="e4" />
          <figcaption>Ecran de control pentru concasor, cu grafice de funcționare</figcaption>
        </figure>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Alte fotografii</h2>
          <ul className="gallery">
            {more.map((id) => (
              <li key={id}>
                <figure>
                  <Photo id={id} size={id === 'e8' ? [640, 427] : undefined} />
                  <figcaption>{photos[id]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="source">Fotografii de pe site-ul firmei, care nu precizează locul sau beneficiarul.</p>
        </div>
      </section>

      <Ask subject="Cerere utilaje" title="Cereți o ofertă">
        Sunați sau scrieți pentru detalii, lămuriri și consultanță despre utilaje.
      </Ask>
    </>
  )
}
