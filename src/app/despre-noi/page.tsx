import React from 'react'
import { Missing, PageHead, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Despre noi',
  'Auto-Dom, firmă înființată în 1991 la Luduș: întâi reprezentanță Oltcit, apoi Citroën, din 2006 partener AD.',
)

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p className="lead">Auto-Dom a fost înființată în 1991 și este una dintre cele mai vechi firme de pe piață.</p>
      </PageHead>

      <section className="wrap split block">
        <div>
          <h2>De la Oltcit la AD Garage</h2>
          <ol className="years">
            <li>
              <strong>1991</strong>
              <span>Firma este înființată. La început a fost reprezentanță Oltcit.</span>
            </li>
            <li>
              <strong>1997</strong>
              <span>Devine reprezentanță Citroën, până în 2006.</span>
            </li>
            <li>
              <strong>2006</strong>
              <span>Devine partener AD, iar ulterior AD Garage.</span>
            </li>
          </ol>
        </div>
        <Photo eager name="firma" />
      </section>

      <section className="tint">
        <div className="wrap split block">
          <Photo name="roata" />
          <div>
            <h2>Echipa</h2>
            <p>
              Echipa este formată din profesioniști cu pregătire de specialitate în repararea și întreținerea mașinilor,
              perfecționați în țară și în străinătate. Ne ocupăm și de medierea reparațiilor cu asigurări.
            </p>
            <p>
              <a href="/servicii">Ce lucrări facem</a>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap split block">
        <div>
          <h2>Cât așteptați mașina</h2>
          <p>
            Aveți la dispoziție un spațiu de așteptare și un restaurant cu terasă. Pentru cei care rămân peste noapte există
            căsuțe de camping.
          </p>
          <p>
            Pentru locuri și cazare, sunați înainte: <Tel to={company.desk} />.
          </p>
          <Missing>numele, programul și telefonul restaurantului și ale campingului.</Missing>
        </div>
        <Photo name="terasa" />
      </section>

      <section className="wrap block">
        <h2>Datele firmei</h2>
        <Missing>denumirea completă, codul fiscal și numărul de la registrul comerțului.</Missing>
      </section>
    </>
  )
}
