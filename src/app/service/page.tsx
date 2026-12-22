import type { Metadata } from 'next'
import React from 'react'
import { Ask, PageHead, Photo } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Service',
  description:
    'Reparații curente, accidentale și capitale, întreținere, revizii și asistență tehnică pentru utilaje de balastieră și carieră, la sediul beneficiarului sau în atelierul Mirfo.',
}

const pack = [
  'Reparații curente, accidentale și capitale',
  'Servicii de întreținere și revizii tehnice',
  'Livrarea de piese de schimb și de uzură',
  'Asistență tehnică la schimbarea subansamblelor',
  'Setarea și reglarea în limite constructive, în funcție de cerințele beneficiarului',
]

export default function Page() {
  return (
    <>
      <PageHead title="Service">
        <p>Suport și consultanță tehnică pentru toate tipurile de utilaje, la sediul dumneavoastră sau în atelierul firmei.</p>
      </PageHead>

      <section className="wrap block split">
        <div>
          <h2>Pachetul de service</h2>
          <ul className="rows">
            {pack.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <figure>
          <Photo first id="service" />
          <figcaption>Stație de concasare cu benzi transportoare</figcaption>
        </figure>
      </section>

      <section className="tint">
        <div className="wrap block split">
          <div>
            <h2>Cine face lucrările</h2>
            <p>Echipa este formată din ingineri și tehnicieni. Firma are un atelier specializat și se deplasează la beneficiar.</p>
            <p>Pentru utilaje, Mirfo asigură și montajul și consultanța de specialitate.</p>
          </div>
          <div>
            <h2>Utilaje de la alt furnizor</h2>
            <p>
              Dacă ați cumpărat utilajele din altă parte și nu sunteți mulțumit de calitatea service&#8288;-&#8288;ului, puteți cere ajutorul
              specialiștilor Mirfo.
            </p>
          </div>
        </div>
      </section>

      <Ask subject="Cerere de service" title="Cereți service din timp">
        Firma vă roagă să trimiteți cererile de service din timp, la telefon sau pe e-mail, ca să poată răspunde prompt.
      </Ask>
    </>
  )
}
