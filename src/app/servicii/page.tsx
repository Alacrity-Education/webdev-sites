import type { Metadata } from 'next'

import { cold, vans } from '@content/company'
import { Ask, Gap, Head, Source, Specs } from '@/components/Bits'
import { Vehicle } from '@/components/Drawings'

export const metadata: Metadata = {
  title: 'Servicii de transport și parc auto',
  description: 'Încărcări complete și grupaj în toată țara. Dube, mașini cu prelată și frigorifice: capacități, volum, dimensiuni și temperaturi.',
}

export default function Services() {
  return (
    <>
      <Head title="Servicii" lead="Soluții de logistică și transport rutier pentru diferite tipuri de mărfuri, în toată țara.">
        <Ask />
      </Head>

      <section className="wrap section split">
        <h2>Transport</h2>
        <dl className="values">
          <div>
            <dt>Încărcare completă sau grupaj</dt>
            <dd>Mașina merge în exclusivitate pentru marfa dumneavoastră sau în regim de grupaj (încărcare parțială).</dd>
          </div>
          <div>
            <dt>Categorii de marfă</dt>
            <dd>Majoritatea tipurilor de marfă: generală, congelată sau refrigerată, efecte personale, textile.</dd>
          </div>
          <div>
            <dt>Ambalare</dt>
            <dd>Paleți, cutii, colete, utilaje și altele.</dd>
          </div>
          <div>
            <dt>Rute</dt>
            <dd>Transporturi în toată țara.</dd>
          </div>
          <div>
            <dt>La cerere</dt>
            <dd>Sprintere cu lift hidraulic. Dacă este cazul, camionul vine cu manipulant, pentru descărcarea mărfii.</dd>
          </div>
        </dl>
      </section>

      <section className="asphalt" id="parc-auto">
        <div className="wrap section">
          <h2>Parc auto</h2>
          <p className="intro">Toate tipurile sunt disponibile pentru încărcări complete sau în regim de grupaj.</p>
          <div className="yard">
            <div>
              <div className="pair"><Vehicle kind="duba" /><Vehicle kind="prelata" /></div>
              <h3>Dube și mașini cu prelată</h3>
              <Specs rows={vans} />
            </div>
            <div>
              <div className="pair"><Vehicle kind="frigorifica" /></div>
              <h3>Frigorifice</h3>
              <Specs rows={cold} />
              <p className="small">Camionete și camioane cu temperatură controlată.</p>
            </div>
          </div>
          <p className="source">Desene orientative, nu mașinile companiei.</p>
          <Source page="servicii-transport.html">Pagina oficială nu este datată: confirmați cifrele la telefon.</Source>
        </div>
      </section>

      <section className="wrap section split">
        <h2>De confirmat înainte de comandă</h2>
        <div className="prose">
          <p>
            <strong>Greutatea.</strong> Pagina oficială dă două cifre pentru dube și prelate: capacitate până la 3,5 tone și
            greutatea mărfii până la 1.500 kg. Pentru o marfă mai grea de 1.500 kg, întrebați la telefon.
          </p>
          <p>
            <strong>Volumul.</strong> Dimensiunile publicate dau un volum mai mare decât cei 20–⁠25 m³ indicați.
            Pentru o marfă voluminoasă, cereți dimensiunile interioare ale mașinii.
          </p>
          <Gap>Tarifele, numărul de mașini și fotografii ale flotei nu sunt publicate pe site-ul oficial.</Gap>
        </div>
      </section>
    </>
  )
}
