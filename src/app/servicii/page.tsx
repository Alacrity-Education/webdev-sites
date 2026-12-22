import React from 'react'
import { Head, Missing, Offer, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Servicii: gaze, apă, canal, termice | Infra Plan',
  'Proiectare și execuție de extinderi de rețele, branșamente și instalații de gaze naturale, apă și canal; instalații termice și sanitare; centrale termice.',
)

export default function Services() {
  return (
    <>
      <Head title="Servicii">
        <p>Proiectăm și executăm instalații, vindem și montăm echipamente și venim la intervenții.</p>
      </Head>
      <div className="wrap block services">
        <section id="gaze">
          <h2>Gaze naturale</h2>
          <div className="flow">
            <p>Proiectare și execuție pentru:</p>
            <ul className="list">
              <li>extinderi de rețele</li>
              <li>branșamente</li>
              <li>instalații de utilizare</li>
            </ul>
            <p>Distribuim detectoare de gaze și electrovane de la 1/2&quot; la 8&quot;.</p>
          </div>
        </section>
        <section id="apa-canal">
          <h2>Apă și canal</h2>
          <div className="flow">
            <p>Proiectare și execuție pentru:</p>
            <ul className="list">
              <li>extinderi de rețele de apă și de canal</li>
              <li>branșamente</li>
              <li>instalații de utilizare</li>
            </ul>
          </div>
        </section>
        <section id="termice">
          <h2>Instalații termice și sanitare</h2>
          <div className="flow">
            <p>Proiectare și execuție. Din lista de lucrări a firmei:</p>
            <ul className="list">
              <li>instalații cu centrale și cazane termice până în 300 kW</li>
              <li>instalații sanitare: apă, canalizare, hidranți, pompe, hidrofoare, grupuri de pompare</li>
            </ul>
          </div>
        </section>
        <section id="centrale">
          <h2>Centrale și echipamente termice</h2>
          <div className="flow">
            <p>Vindem și montăm:</p>
            <ul className="list">
              <li>centrale termice și boilere</li>
              <li>panouri solare</li>
              <li>generatoare de aer cald, convectoare, arzătoare, tuburi radiante</li>
            </ul>
            <p>
              Mărci publicate de firmă: Viessmann, Ariston, Baxi, Sarigas, Ecowater, Wilo, Airkool, Henson. Lista este nedatată; întrebați la telefon ce
              mărci sunt disponibile acum.
            </p>
          </div>
        </section>
        <section id="climatizare">
          <h2>Climatizare</h2>
          <div className="flow">
            <p>Proiectare, montare și vânzare de instalații de climatizare.</p>
          </div>
        </section>
        <section id="interventii">
          <h2>Intervenții non-stop</h2>
          <div className="flow">
            <p>
              Remedierea defecțiunilor și verificări. Pentru gaze, serviciul este publicat ca disponibil 24h/7z; confirmați programul la <Tel />.
            </p>
            <p>
              <a href="/interventii">Despre intervenții</a>
            </p>
          </div>
        </section>
        <Missing>prețurile. Firma nu publică tarife; cereți o ofertă.</Missing>
      </div>
      <div className="tint">
        <Offer />
      </div>
    </>
  )
}
