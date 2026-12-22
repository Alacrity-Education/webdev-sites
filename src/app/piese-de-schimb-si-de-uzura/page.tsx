import type { Metadata } from 'next'
import React from 'react'
import { Ask, Missing, PageHead, Photo } from '@/components/Bits'
import { crushers } from '@/site/company'

export const metadata: Metadata = {
  title: 'Piese de schimb și de uzură',
  description:
    'Piese de schimb și de uzură pentru concasoare conice, cu fălci și cu impact: Sandvik, Svedala, Metso, Pegson, Terex, Nordberg, Symons, Telsmith și altele.',
}

const types = [
  ['C', 'Conice'],
  ['F', 'Cu fălci'],
  ['I', 'Cu impact'],
] as const

export default function Page() {
  return (
    <>
      <PageHead title="Piese de schimb și de uzură">
        <p>
          Mirfo livrează o gamă largă de piese de schimb și de uzură, care acoperă majoritatea utilajelor de carieră și
          balastieră.
        </p>
      </PageHead>

      <section className="wrap block parts">
        <div>
          <h2>Piese pentru ce concasoare</h2>
          <table>
            <caption>Exemple de utilaje, după marcă și tip de concasor</caption>
            <thead>
              <tr>
                <th scope="col">Marcă</th>
                {types.map(([k, t]) => (
                  <th key={k} scope="col">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {crushers.map(([brand, has]) => (
                <tr key={brand}>
                  <th scope="row">{brand}</th>
                  {types.map(([k]) => (
                    <td key={k}>
                      {(has as string).includes(k) ? (
                        <>
                          <svg aria-hidden="true" height="18" viewBox="0 0 18 18" width="18">
                            <path d="M2.5 9.5l4.2 4.3L15.5 4" fill="none" stroke="currentColor" strokeWidth="3" />
                          </svg>
                          <span className="sr">da</span>
                        </>
                      ) : (
                        <span className="sr">nu apare în exemple</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="source">
            „Cu impact” înseamnă cu ax vertical sau orizontal. Lista cuprinde numai exemplele date de firmă pe site-ul ei. Mărcile
            aparțin producătorilor și nu arată un parteneriat. Dacă utilajul dumneavoastră lipsește din listă, întrebați.
          </p>
        </div>
        <div>
          <h2>Ce se livrează</h2>
          <figure>
            <div className="thumbs">
              <Photo id="schimb1" size={[120, 90]} />
              <Photo id="schimb2" size={[120, 90]} />
            </div>
            <figcaption>Piese de schimb</figcaption>
          </figure>
          <figure>
            <div className="thumbs">
              <Photo id="uzura1" size={[126, 90]} />
              <Photo id="uzura2" size={[126, 90]} />
            </div>
            <figcaption>Piese de uzură</figcaption>
          </figure>
          <p>
            Firma livrează și <a href="/utilaje-si-echipamente#componente">componente pentru utilaje</a>: blindaje, motoare
            vibratoare, site, reductoare, role și altele.
          </p>
          <Missing>prețurile și termenele de livrare. Până atunci, cereți-le la telefon.</Missing>
        </div>
      </section>

      <Ask subject="Cerere piese" title="Cereți o piesă">
        Sunați sau scrieți pentru detalii și întrebări despre piesele de schimb și de uzură.
      </Ask>
    </>
  )
}
