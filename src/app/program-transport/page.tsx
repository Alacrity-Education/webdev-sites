import type { Metadata } from 'next'

import { Board } from '@/components/Board'
import { Confirm, Gap, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Program transport', description: 'Orele curselor Exclusiv LV între Satu Mare și Tarna Mare, Culciu Mare, Apateu, Halmeu, Porumbești, Turț și Gherța Mică, pe zile.' }

export default function Page() {
  return (
    <>
      <PageHead title="Program transport" lead="Cinci rute din Satu Mare. Alegeți sensul și ziua, apoi deschideți ruta pentru tabelul întreg." />
      <section className="red">
        <div className="wrap section">
          <h2 className="sr">Orele pe rute</h2>
          <Confirm />
          <Board both />
        </div>
      </section>
      <div className="wrap section">
        <h2>Înainte de drum</h2>
        <Gap>Prețurile biletelor, stațiile, durata drumului, programul de sărbători și orarul de weekend pentru Tarna Mare, Apateu și Gherța Mică.</Gap>
      </div>
    </>
  )
}
