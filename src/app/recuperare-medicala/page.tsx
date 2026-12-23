import type { Metadata } from 'next'

import { CallButton, Ext, Gap, Head, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Recuperare medicală prin înot',
  description: 'Recuperare fizică prin înot și hidrokinetoterapie la Complexul Delmadi din Piatra Neamț: ce publică complexul și unde puteți întreba.',
}

export default function Page() {
  return (
    <>
      <Head title="Recuperare medicală" lead="Recuperare fizică prin înot și hidrokinetoterapie.">
        <p className="buttons"><CallButton /></p>
      </Head>
      <section className="wrap section two">
        <div className="prose">
          <h2>Cum descrie complexul metoda</h2>
          <blockquote>
            <p>„Metodologia hidrokinetoterapiei reprezintă baza recuperării medicale, una din principalele forme de refacere a funcțiilor diminuate în urma unor boli sau traumatisme.”</p>
            <p>„Apa acționează ca o pernă gigantică, scade uzura mușchilor, a tendoanelor și protejează articulațiile.”</p>
          </blockquote>
          <p><Ext to="recuperare.html">Textul întreg despre recuperare</Ext></p>
          <Source page="recuperare.html" />
        </div>
        <div className="prose">
          <h2>Înainte să veniți</h2>
          <p>Discutați cu medicul dumneavoastră, apoi sunați la recepție și întrebați ce ședințe se fac și cu cine.</p>
          <Gap>Serviciile de recuperare oferite acum, specialiștii, programul, tarifele și dacă este nevoie de trimitere.</Gap>
          <p>Complexul are și cursuri de <a href="/aquagym">aquagym</a>, cu program și tarife publicate, și de <a href="/cursuri">înot</a>, cu tarife publicate.</p>
        </div>
      </section>
    </>
  )
}
