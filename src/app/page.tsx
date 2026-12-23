import { photos } from '@content/photos'
import { Order, OrderButtons, Picture } from '@/components/Bits'
import { Coverage } from '@/components/Coverage'

const cargo = [
  ['Marfă generală', 'pe camioane cu prelată sau mega'],
  ['Frigorific', 'pentru marfă la temperatură controlată'],
  ['Agabaritic', 'pentru încărcături cu dimensiuni depășite'],
  ['ADR', 'pentru mărfuri periculoase'],
  ['Grupaje', 'mai multe încărcături într-un singur camion'],
  ['Transport expres', 'pentru marfa urgentă'],
]

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>Transport rutier de marfă în România și în toată Europa</h1>
            <div>
              <p className="lead">Mergem cu camioanele noastre, iar la cerere ajungem și în Uzbekistan, Iran sau Irak.</p>
              <OrderButtons />
            </div>
          </div>
          <Coverage />
        </div>
      </div>

      <section className="section wrap split" aria-labelledby="marfa">
        <div>
          <h2 id="marfa">Ce transportăm</h2>
          <p>Transporturile se fac după convenția CMR și sunt asigurate la 100.000 EUR. Valoarea se poate suplimenta.</p>
          <p>Sunați înainte ca să confirmați ruta, camionul și asigurarea.</p>
        </div>
        <dl className="cargo">
          {cargo.map(([name, what]) => <div key={name}><dt>{name}</dt><dd>{what}</dd></div>)}
        </dl>
      </section>

      <section className="section band" aria-labelledby="servicii">
        <div className="wrap">
          <h2 id="servicii">Servicii</h2>
          <ul className="rings">
            <li>
              <a className="ring" href="/servicii#transport">Transport rutier de marfă</a>
              <p>Intern și internațional, cu grupaje și transport expres.</p>
            </li>
            <li>
              <a className="ring" href="/servicii#logistica">Logistică și manipulare</a>
              <p>Depozit cu suprafața de 350 mp pentru marfa clienților.</p>
            </li>
            <li>
              <a className="ring" href="/servicii#service">Service auto</a>
              <p>Reparații pentru autotractoare și semiremorci, plus vulcanizare.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section wrap beside" aria-labelledby="parc">
        <Picture photo={photos.yard} />
        <div>
          <h2 id="parc">Parc auto propriu</h2>
          <p>Avem camioane de 24 de tone, cu GPS: știm în orice moment unde se află marfa dumneavoastră.</p>
          <p><a href="/parc-auto">Vedeți parcul auto</a></p>
        </div>
      </section>

      <Order />
    </>
  )
}
