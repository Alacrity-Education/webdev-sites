import type { Metadata } from 'next'

import { MOBILE, MOBILE_2 } from '@content/company'
import { photos } from '@content/photos'
import { fitness, gear, lessons } from '@content/prices'
import { CallButton, Gap, Head, Prices, PriceSource, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cursuri de înot pentru copii și adulți',
  description: 'Cursuri de înot în Piatra Neamț pentru copii și adulți, în grup sau individual: etape, tarife și telefoane pentru înscriere.',
}

export default function Page() {
  return (
    <>
      <Head title="Cursuri de înot pentru copii și adulți" lead="În grup sau individual, organizate de Club Sportiv Delmadi în bazinul complexului." photo={photos.lanes}>
        <p className="buttons"><CallButton n={MOBILE} /> <a className="btn btn-line" href="#tarife">Tarife</a></p>
      </Head>

      <section className="wrap section two">
        <div className="prose">
          <h2>Cum se învață</h2>
          <p>Copiii sunt împărțiți pe culoare, după nivelul fiecăruia. Cei care învață repede să stea la suprafață trec la alt antrenor.</p>
          <ol className="steps">
            <li><h3>Adaptarea la apă</h3><p>Echilibrul, respirația, mișcări simple de coordonare și deplasarea cu colac, aripioare sau baghetă.</p></li>
            <li><h3>Exerciții de bază</h3><p>Executarea corectă și relaxată a exercițiilor, simțul tempoului, rezistența la efort.</p></li>
            <li><h3>Craul și spate</h3><p>Mișcările de bază ale celor două procedee și coordonarea brațelor și a picioarelor cu respirația.</p></li>
          </ol>
          <p>După calitățile fizice ale cursanților se face prima selecție pentru performanță.</p>
          <Source page="initiere.html" />
        </div>
        <div className="prose">
          <h2>Înscrieri</h2>
          <p className="big-tel"><Tel n={MOBILE} /><br /><Tel n={MOBILE_2} /></p>
          <p>
            Cu Adrian Zaharia, profesor antrenor maestru, și Marinela Zaharia, instructor acvatic și aquagym. <a href="/despre-noi#echipa">Echipa Delmadi</a>
          </p>
          <Gap>Zilele și orele cursurilor, vârsta minimă și mărimea grupelor.</Gap>
        </div>
      </section>

      <section className="band" id="tarife">
        <div className="wrap section two">
          <div>
            <h2>Tarife</h2>
            <p className="note">O ședință are 50 de minute.</p>
            <Prices items={lessons} />
          </div>
          <div className="stack">
            <div>
              <h2>Echipament</h2>
              <Prices items={gear} />
            </div>
            <div id="fitness">
              <h2>Fitness-aerobic și Tabata</h2>
              <Prices items={fitness} />
              <p className="note">Zilele și orele nu sunt publicate. Întrebați la recepție.</p>
            </div>
          </div>
          <div className="wide"><PriceSource /></div>
        </div>
      </section>

      <section className="wrap section prose" id="performanta">
        <h2>Performanță</h2>
        <p>
          Club Sportiv Delmadi este afiliat la Federația Română de Natație din 2014 și poate înscrie sportivi în competiții naționale și
          internaționale. Clubul organizează la Piatra Neamț Cupa Delmadi și Cupa Moș Delmadi.
        </p>
        <p><a href="/competitii">Competiții și rezultate</a></p>
        <Gap>Grupa de performanță: antrenamente, condiții de intrare și antrenori.</Gap>
        <Source page="index-1.html">Cele două cupe sunt pe prima pagină a site-ului oficial.</Source>
      </section>
    </>
  )
}
