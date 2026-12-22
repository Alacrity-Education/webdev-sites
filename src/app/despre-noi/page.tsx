import type { Metadata } from 'next'
import React from 'react'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Imaxim, firmă de servicii auto din Ploiești, înființată în 1994: misiune, obiective și certificarea calității.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p>Imaxim este o societate înființată în 1994. Obiectul principal de activitate sunt serviciile în domeniul auto.</p>
      </PageHead>
      <section className="wrap split block">
        <div>
          <h2>Maxim de seriozitate</h2>
          <p>
            Misiunea noastră este să ne menținem ca furnizor de servicii de calitate superioară în repararea și întreținerea
            autovehiculelor.
          </p>
          <p>La Imaxim ne dorim să:</p>
          <ul className="dots">
            <li>stabilim relații interactive cu toți clienții, pentru servicii de calitate</li>
            <li>îmbunătățim permanent calitatea serviciilor noastre</li>
            <li>sporim încrederea clienților în serviciile oferite</li>
            <li>ne dezvoltăm portofoliul de clienți</li>
            <li>dăm dovadă de promptitudine și să respectăm termenele contractuale</li>
            <li>dovedim loialitate față de partenerii noștri de afaceri</li>
          </ul>
          <p>
            Ne propunem să respectăm și să depășim cerințele clienților, să respectăm cerințele legale și să îmbunătățim
            continuu sistemul de management al calității.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="Farul și aripa unei mașini argintii" height={185} src="/foto/far-masina.webp" width={336} />
      </section>
      <section className="tint">
        <div className="wrap block">
          <h2>Certificarea calității</h2>
          <p>
            Certificat SR EN ISO 9001:2008, seria C nr. 1965, emis la <span className="nb">24 ianuarie 2014</span> și valabil
            până la <span className="nb">23 ianuarie 2017</span>. Pentru situația actuală, întrebați firma.
          </p>
          <p className="source">Pe site-ul firmei apare și sigla ISO 9001:2000, versiunea din anul 2000 a standardului.</p>
        </div>
      </section>
    </>
  )
}
