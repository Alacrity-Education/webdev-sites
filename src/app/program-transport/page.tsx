import type { Metadata } from 'next'

import { PHONE, PHONE_ROUTES, READ } from '@content/company'
import { Board } from '@/components/Board'
import { Gap, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Program transport', description: 'Orele curselor Exclusiv LV între Satu Mare și Tarna Mare, Culciu Mare, Apateu, Halmeu, Porumbești, Turț și Gherța Mică, pe zile.' }

export default function Page() {
  return (
    <>
      <PageHead title="Program transport" lead="Cinci rute din Satu Mare. Alegeți sensul și ziua, apoi deschideți ruta pentru tabelul întreg." />
      <section className="red">
        <div className="wrap section">
          <h2 className="sr">Orele pe rute</h2>
          <Board both />
        </div>
      </section>
      <div className="wrap section">
        <h2>Înainte de drum</h2>
        <p className="intro">Orele sunt cele din tabelele de pe site-ul oficial, citite la {READ}. Tabelele nu au dată, așa că vă rugăm să confirmați ora la <Tel n={PHONE} /> sau <Tel n={PHONE_ROUTES} />.</p>
        <p className="intro">Tabelele oficiale scriu doar localitatea deasupra orelor. Aici sunt citite ca ore de plecare din acea localitate.</p>
        <Gap>Prețurile biletelor, stațiile, durata drumului și programul de sărbători nu sunt publicate. Pentru Tarna Mare, Apateu și Gherța Mică nu este publicat orarul de weekend.</Gap>
      </div>
    </>
  )
}
