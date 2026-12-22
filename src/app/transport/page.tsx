import type { Metadata } from 'next'

import { LANDLINE, MOBILE } from '@content/company'
import { PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Transport intern și internațional, condiții', description: 'Transport de persoane cu Romdantrans: curse regulate, transferuri, excursii și condițiile de transport publicate de companie.' }

export default function Page() {
  return (
    <>
      <PageHead title="Transport intern și internațional" lead="Curse regulate, transferuri, tururi de oraș, excursii și circuite." />
      <div className="wrap section two">
        <section>
          <h2>Ce oferă compania</h2>
          <ul>
            <li><a href="/curse">Curse regulate</a> din Bârlad și din împrejurimi, spre Brașov, Sibiu, Iași, Galați și Vaslui.</li>
            <li>Transferuri, tururi de oraș, excursii și circuite în toată țara.</li>
            <li><a href="/inchirieri-autocare">Închirieri</a> pentru excursii interne și internaționale.</li>
          </ul>
          <p>Compania verifică permanent starea tehnică a mașinilor și gradul de oboseală al șoferilor.</p>
        </section>
        <section id="conditii">
          <h2>Condiții de transport</h2>
          <ul>
            <li>Rezervările se fac cu cel puțin 24 de ore înainte.</li>
            <li>La rezervarea în aplicația RezBil, plata se face la îmbarcare.</li>
            <li>Mașinile au spațiu de bagaje.</li>
            <li>Grupurile organizate de elevi, studenți și pensionari primesc reducere.</li>
          </ul>
        </section>
      </div>
      <div className="wrap section-tail">
        <div className="gap">
          <p><strong>De completat de companie.</strong> Un regulament de transport nu este publicat pe site-ul oficial. Lipsesc:</p>
          <ul>
            <li>bagajele: număr, greutate, obiecte interzise;</li>
            <li>anularea rezervării și restituirea banilor;</li>
            <li>biletele pentru copii și reducerile individuale;</li>
            <li>animalele de companie;</li>
            <li>întârzierile și cursele anulate.</li>
          </ul>
          <p>Până atunci, întrebați la <Tel n={MOBILE} /> sau <Tel n={LANDLINE} />.</p>
        </div>
      </div>
    </>
  )
}
