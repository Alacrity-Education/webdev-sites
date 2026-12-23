import type { Metadata } from 'next'

import { PHONE } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Order, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Transport rutier de marfă intern și internațional, depozit de 350 mp, service auto și vulcanizare pentru camioane.',
}

export default function Services() {
  return (
    <>
      <Head title="Servicii" lead="Transportăm marfă, o depozităm și reparăm autotractoare și semiremorci.">
        <ul className="rings">
          <li><a className="ring" href="#transport">Transport rutier de marfă</a></li>
          <li><a className="ring" href="#logistica">Logistică și manipulare</a></li>
          <li><a className="ring" href="#service">Service auto</a></li>
        </ul>
      </Head>

      <section id="transport" className="section wrap split">
        <div>
          <h2>Transport rutier de marfă</h2>
          <Picture photo={photos.large} />
        </div>
        <div>
          <h3>Transport intern</h3>
          <p>Acoperim toată România, în principal cu flota proprie.</p>
          <h3>Transport internațional</h3>
          <p>Transportăm în Uniunea Europeană și în toată Europa, după convenția CMR. La cerere mergem și în țări precum Uzbekistan, Iran sau Irak.</p>
          <h3>Tipuri de transport</h3>
          <ul>
            <li>marfă generală</li>
            <li>frigorific</li>
            <li>agabaritic</li>
            <li>ADR (mărfuri periculoase)</li>
            <li>grupaje și transport expres</li>
          </ul>
          <h3>Asigurarea mărfii</h3>
          <p>Transporturile sunt asigurate la 100.000 EUR, iar valoarea se poate suplimenta. Confirmați suma la telefon, la <Tel n={PHONE} />.</p>
        </div>
      </section>

      <section id="logistica" className="section band">
        <div className="wrap split">
          <div>
            <h2>Logistică și manipulare</h2>
            <Picture photo={photos.hall} />
          </div>
          <div>
            <p>Avem un depozit cu suprafața de 350 mp, pentru activitatea de logistică a clienților noștri.</p>
            <p>Sunați la <Tel n={PHONE} /> ca să aflați ce spațiu este liber și în ce condiții primim marfa.</p>
          </div>
        </div>
      </section>

      <section id="service" className="section wrap split">
        <div>
          <h2>Service auto</h2>
          <Picture photo={photos.workshop} />
        </div>
        <div>
          <p>Am început prin a ne repara singuri camioanele. Cu timpul, am deschis service-⁠ul și pentru alte firme.</p>
          <ul>
            <li>diagnostic și reparații rapide</li>
            <li>reparații și întreținere multi-⁠marcă, pentru autotractoare și semiremorci</li>
            <li>piese de bază mereu în stoc; restul vin rapid, printr-⁠o rețea de furnizori</li>
            <li>stație de vulcanizare</li>
          </ul>
          <p>Sunați înainte să veniți: <Tel n={PHONE} />.</p>
          <Gap>programul depozitului, al service-⁠ului și al stației de vulcanizare.</Gap>
        </div>
      </section>
      <Order />
    </>
  )
}
