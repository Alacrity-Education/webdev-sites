import type { Metadata } from 'next'

import { shop, suppliers, wholesale } from '@content/company'
import { DepartmentFacts, Gap, Head } from '@/components/Bits'
import { Parts } from '@/components/Drawings'

export const metadata: Metadata = {
  title: 'Vânzare piese auto',
  description: 'Piese de schimb auto, accesorii și consumabile la Inter-Expres în Câmpulung Muscel: en-gross pe Str. Traian și magazin pe Str. Negru Vodă nr. 204.',
}

export default function PartsPage() {
  return (
    <>
      <Head
        title="Vânzare piese auto"
        lead={<>O gamă variată de piese de schimb, accesorii și consumabile, <span className="nowrap">en-gross</span> și <span className="nowrap">en-detail</span>.</>}
        drawing={<Parts />}
      />
      <div className="wrap section two">
        <section id="en-gross" className="prose">
          <h2>En-gross</h2>
          <p>Piese de schimb auto, în principal pentru mărci autohtone precum ARO, Raba și tractor, dar și pentru Saviem și altele.</p>
          <DepartmentFacts d={wholesale} />
        </section>
        <section id="magazin" className="prose">
          <h2>En-detail, la magazin</h2>
          <p>Piese pentru autoturisme de producție internă și internațională.</p>
          <DepartmentFacts d={shop} />
        </section>
      </div>
      <section className="band section">
        <div className="wrap">
          <h2>Principalii furnizori</h2>
          <p className="intro">Lucrăm cu producători și importatori ai pieselor pe care le vindem, firme din România și din străinătate. În total, avem <span className="nowrap">peste 50 de furnizori</span>.</p>
          <ul className="suppliers">{suppliers.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="intro">Furnizorii și stocul se pot schimba. Pentru o anumită piesă, sunați înainte.</p>
          <Gap>mărcile de piese vândute acum în magazin și condițiile pentru comenzi en-gross.</Gap>
        </div>
      </section>
    </>
  )
}
