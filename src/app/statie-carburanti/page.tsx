import { Convoy } from '@/components/Drawings'
import { CallButton, Card, Missing, PageHead } from '@/components/ui'
import { company } from '@/lib/data'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta('/statie-carburanti', 'Stație carburanți', 'Stația de carburanți Media-Trans din Galați, Drumul de Centură nr. 67: carburanți pentru autoturisme, autoutilitare și camioane.')

export default function Fuel() {
  return (
    <>
      <PageHead title="Stație carburanți" lead="Carburanți pentru toate tipurile de autoturisme, autoutilitare și camioane."><Convoy /></PageHead>
      <section className="wrap section split">
        <div>
          <h2>Drumul de Centură nr.{' '}67, Galați</h2>
          <p>Alimentați autoturisme, autoutilitare și camioane în același loc. Stația este pe Drumul de Centură, între Strada Brăilei și Strada Prelungirea Brăilei.</p>
          <p className="actions"><CallButton /><a className="button button-line" href={company.map}>Vedeți pe hartă</a></p>
        </div>
        <Missing items={['tipurile de carburant de la pompă', 'prețurile zilei', 'programul stației', 'modalitățile de plată']} />
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>Dacă tot opriți</h2>
          <div className="cards">
            <Card icon="oil" title="Uleiuri și aditivi" href="/comercializare-produse">O gamă variată de uleiuri, aditivi și accesorii auto.</Card>
            <Card icon="tractor" title="Spălătorie" href="/spalatorie">Pentru autoturisme și autotractoare.</Card>
            <Card icon="tyre" title="Vulcanizare" href="/spalatorie#vulcanizare">Sunați înainte, ca să aflați dacă puteți veni imediat.</Card>
          </div>
        </div>
      </section>
    </>
  )
}
