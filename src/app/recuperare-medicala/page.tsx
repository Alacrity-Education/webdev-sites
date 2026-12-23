import type { Metadata } from 'next'

import { CallButton, Ext, Gap, Head } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Recuperare medicală prin înot',
  description: 'Recuperare fizică prin înot și hidrokinetoterapie la Complexul Delmadi din Piatra Neamț: ce este metoda și unde puteți întreba.',
}

export default function Page() {
  return (
    <>
      <Head title="Recuperare medicală" lead="Recuperare fizică prin înot și hidrokinetoterapie.">
        <p className="buttons"><CallButton /></p>
      </Head>
      <section className="wrap section two">
        <div className="prose">
          <h2>Despre metodă</h2>
          <p>Hidrokinetoterapia este una dintre principalele forme de refacere a funcțiilor diminuate în urma unor boli sau traumatisme.</p>
          <p>Apa acționează ca o pernă gigantică: scade uzura mușchilor și a tendoanelor și protejează articulațiile.</p>
          <p><Ext to="recuperare.html">Mai multe despre recuperare</Ext></p>
        </div>
        <div className="prose">
          <h2>Înainte să veniți</h2>
          <p>Discutați cu medicul dumneavoastră, apoi sunați la recepție și întrebați ce ședințe se fac și cu cine.</p>
          <Gap>Serviciile de recuperare oferite acum, specialiștii, programul, tarifele și dacă este nevoie de trimitere.</Gap>
          <p>Complexul are și cursuri de <a href="/aquagym">aquagym</a> și de <a href="/cursuri">înot</a>.</p>
        </div>
      </section>
    </>
  )
}
