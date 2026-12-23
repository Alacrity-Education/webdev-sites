import { CarZone, FoamCar, Icon, type IconName } from '@/components/Drawings'
import { CallButton, Missing, PageHead } from '@/components/ui'
import { company, wash } from '@/lib/data'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta('/spalatorie', 'Spălătorie', 'Spălătoria Media-Trans din Galați: jet, spălare exterioară și interioară, motor, cosmetizare tapițerie și caroserie, autotractoare, covoare și vulcanizare.')

const others: { id: string; icon: IconName; title: string; text: string }[] = [
  { id: 'autotractoare', icon: 'tractor', title: 'Autotractoare', text: 'Spălăm și autotractoare, nu doar autoturisme.' },
  { id: 'covoare', icon: 'carpet', title: 'Covoare', text: 'Spălare profesională de covoare, cu uscare rapidă prin centrifugare.' },
  { id: 'vulcanizare', icon: 'tyre', title: 'Vulcanizare', text: 'Sunați înainte, ca să aflați dacă puteți veni imediat.' },
]

export default function Wash() {
  return (
    <>
      <PageHead title="Spălătorie" lead="Curățare auto la exterior, la interior și la motor, degresare, ceruire și polish."><FoamCar /></PageHead>
      <section className="wrap section split">
        <div>
          <h2>Cum lucrăm</h2>
          <p>Spălarea exterioară are șapte etape, dintre care două de spumare. Folosim produse originale, de calitate superioară, care nu afectează suprafața componentelor mașinii.</p>
          <p>Suntem atenți la detalii, pentru ca rezultatul final să arate impecabil. Cât lucrăm la mașină, puteți bea o cafea, un ceai sau o băutură răcoritoare în cafeneaua noastră.</p>
        </div>
        <Missing items={['prețul fiecărui serviciu', 'programul spălătoriei']} />
      </section>

      <section className="wrap">
        <h2 className="sr">Serviciile de spălare</h2>
        {wash.map((w) => (
          <article key={w.id} id={w.id} className="service">
            <CarZone zone={w.id} />
            <div>
              <h3>{w.name}</h3>
              {w.note && <p>{w.note}</p>}
              {w.booking && (
                <p>
                  <strong>Cu programare.</strong> Durează {w.duration} și se face mai ales în cursul săptămânii.
                  Confirmați durata la <a href={company.phone.href}>{company.phone.label}</a>.
                </p>
              )}
            </div>
            <div>
              {w.intro && <p>{w.intro}</p>}
              <ul className="steps">{w.steps.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Autotractoare, covoare și vulcanizare</h2>
          <div className="cards">
            {others.map((o) => (
              <article key={o.id} id={o.id} className="card">
                <Icon name={o.icon} />
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
          <p className="actions"><CallButton>Programări și întrebări:</CallButton></p>
        </div>
      </section>
    </>
  )
}
