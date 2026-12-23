import type { Metadata } from 'next'

import { PHONE, official } from '@content/company'
import { TIMETABLE_DATE, routes } from '@content/routes'
import { Gap, PageHead, Source, Stops, Tel } from '@/components/Bits'
import { Timetable } from '@/components/Timetable'

export const metadata: Metadata = { title: 'Curse regulate', description: 'Cursele Viltrans Râmnicu Vâlcea – Izvorul Rece și Râmnicu Vâlcea – Obogeni: traseul, orarul din 1 ianuarie 2015 și abonamentele. Confirmare la 0745 641 805.' }

export default function Page() {
  return (
    <>
      <PageHead title="Curse regulate" lead="Două trasee din Râmnicu Vâlcea spre comuna Stoilești, prin Băbeni și Galicea." />
      <div className="wrap section">
        <p className="warn"><strong>Sună înainte de a pleca la drum: <Tel n={PHONE} />.</strong> Orele de mai jos sunt din orarul de la {TIMETABLE_DATE} și se poate să se fi schimbat. Întreabă și cum circulăm de sărbători.</p>
        {routes.map((r) => (
          <section key={r.slug} id={r.slug} className="route">
            <h2>{r.name}<small>Orar din {TIMETABLE_DATE}</small></h2>
            <Stops stops={r.stops} label={`Traseul ${r.name}`} />
            <Timetable route={r} />
          </section>
        ))}
        <p>Cursa de la 5:20 din Obogeni are în orar mențiunea „SAT”. Întreabă la telefon ce înseamnă înainte să te bazezi pe ea.</p>
      </div>
      <section className="band">
        <div className="wrap section split">
          <div className="prose">
            <h2>Abonamente</h2>
            <p>Cu un abonament pe o lună întreagă sau pe jumătate de lună ai o reducere de 40% din prețul cumulat al biletelor.</p>
            <p>Confirmă reducerea și prețul la telefon: <Tel n={PHONE} />.</p>
          </div>
          <div className="prose">
            <Gap>orarul în vigoare, prețul biletelor și al abonamentelor, stația de plecare din Râmnicu Vâlcea și orele din stațiile de pe traseu.</Gap>
            <Source page={official.routes} />
          </div>
        </div>
      </section>
    </>
  )
}
