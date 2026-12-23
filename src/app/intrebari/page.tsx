import React from 'react'
import { Page } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Întrebări',
  'Cum se fac programări pentru ITP la M&V Auto, cât durează inspecția și ce aduceți cu dumneavoastră.',
)

export default function Questions() {
  return (
    <Page title="Întrebări">
      <h2>Cum se fac programări pentru ITP?</h2>
      <p>Programările se fac doar telefonic, în timpul programului de lucru. Sunați direct la stația la care vreți să veniți.</p>
      <h2>Ce trebuie să pregătesc?</h2>
      <p>
        Asigurați-{'⁠'}vă că aveți toate <a href="/documente-necesare">actele necesare</a> și că vehiculul este în stare
        bună.
      </p>
      <h2>Cât durează inspecția?</h2>
      <p>
        Rezervați aproximativ <span className="nb">o oră și jumătate</span>.
      </p>
      <h2>Pot lăsa mașina la stație?</h2>
      <p>Da. O puteți lăsa la noi și reveni mai târziu după ea.</p>
      <h2>Aveți altă întrebare?</h2>
      <p>Pentru mai multe detalii, nu ezitați să ne sunați.</p>
    </Page>
  )
}
