import type { Metadata } from 'next'
import React from 'react'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Imaxim, firmă de servicii auto din Ploiești, înființată în 1994: misiunea și obiectivele ei.',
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
        <img alt="Farul și aripa unei mașini argintii" height={122} src="/foto/far-masina.webp" width={336} />
      </section>
    </>
  )
}
