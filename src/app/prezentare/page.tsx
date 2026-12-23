import type { Metadata } from 'next'

import { GROUP } from '@content/company'
import { WAREHOUSE } from '@content/photos'
import { Ask, PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Prezentare',
  description: 'Ferest Oradea: interfața dumneavoastră cu furnizorii de transport și de manevră, pe piața internă și internațională a transporturilor de mărfuri.',
}

export default function Prezentare() {
  return (
    <>
      <PageHead title="Prezentare Ferest Oradea" lead="O echipă cu experiență pe piața internă și internațională a transporturilor feroviare de mărfuri, disponibilă pentru un transport eficient al mărfurilor dumneavoastră." />
      <div className="wrap section split top">
        <div className="stack prose">
          <h2>Ce oferim</h2>
          <p>Lucrăm în strânsă legătură cu partenerii locali sau internaționali. Dorim să oferim clienților noștri transparența și siguranța de care au nevoie pentru derularea transporturilor de mărfuri în cele mai bune condiții calitate-preț.</p>
          <h2>Interfața cu furnizorii de transport</h2>
          <p>Putem fi interfața dumneavoastră în relația cu furnizorii de transport și de manevră, astfel încât să eficientizăm aceste activități.</p>
          <p>Negociem în numele dumneavoastră cu operatorii de transport, cu transparență totală, pentru menținerea costurilor de transport la nivelul actual, chiar dacă aceștia solicită majorări de tarife datorate inflației sau prețurilor la combustibili și energie.</p>
          <h2>Transport „door to door”</h2>
          <p>Prin parteneriatele încheiate putem pune la dispoziție sistemul de centre logistice din Europa, pentru a folosi împreună cu dumneavoastră transportul „door to door” și a crește calitatea serviciilor oferite clienților dumneavoastră.</p>
          <h2>Analiza costurilor</h2>
          <p>Pe baza datelor puse la dispoziție de dumneavoastră, specialiștii noștri caută și alte posibilități de eficientizare a transportului la și de la societatea dumneavoastră și de optimizare a costurilor.</p>
        </div>
        <div className="stack">
          <Picture p={WAREHOUSE} eager className="slant small-photo" />
          <h2>Grupul Ferest Logistic</h2>
          <p>Din grup face parte și Ferest Logistics, cu sediul în București.</p>
          <p><a className="go" href={GROUP}>Site-ul Ferest Logistics <span aria-hidden="true">↗</span></a></p>
        </div>
      </div>
      <section className="band"><div className="wrap section stack"><h2>Spuneți-ne ce aveți de transportat</h2><Ask /></div></section>
    </>
  )
}
