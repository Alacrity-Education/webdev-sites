import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { aquagym } from '@content/prices'
import { CallButton, Ext, Head, Prices, PriceSource, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Aquagym',
  description: 'Aquagym la Delmadi, Piatra Neamț: luni, joi și vineri de la 19:00, cu Marinela Zaharia. Program, bazin și tarife.',
}

const days = [['Luni', 'bazinul mic'], ['Joi', 'bazinul mare'], ['Vineri', 'bazinul mic']] as const

export default function Page() {
  return (
    <>
      <Head title="Aquagym" lead="Gimnastică în apă, luni, joi și vineri de la 19:00, cu instructoarea Marinela Zaharia." photo={photos.aquagym}>
        <p className="buttons"><CallButton /></p>
      </Head>
      <section className="wrap section two">
        <div>
          <h2>Program</h2>
          <table className="week">
            <thead><tr><th scope="col">Ziua</th><th scope="col">Ora</th><th scope="col">Unde</th></tr></thead>
            <tbody>{days.map(([d, b]) => <tr key={d}><th scope="row">{d}</th><td>19:00–20:00</td><td>{b}</td></tr>)}</tbody>
          </table>
          <p className="note">O ședință are 50 de minute. Rezervările se fac la recepție.</p>
          <Source page="aquagym.html" />
        </div>
        <div>
          <h2>Tarife</h2>
          <Prices items={aquagym} />
          <PriceSource />
          <p className="note">Pagina de aquagym de pe site-ul oficial are sume mai vechi (385 și 460 de lei). Aici sunt cele de pe prima pagină, modificată mai recent.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap section prose">
          <h2>Cum descrie complexul cursul</h2>
          <blockquote>
            <p>„Aquagym (gimnastica în apă) reprezintă o metodă ingenioasă de a face mișcare și de a te relaxa, în același timp.”</p>
            <p>„Cel mai important este că nu este nevoie să știi să înoți ca să poți face antrenamente în bazin.”</p>
          </blockquote>
          <p><Ext to="aquagym.html">Textul întreg despre aquagym</Ext></p>
          <p className="note">Citatele sunt de pe pagina de aquagym și dintr-o imagine de pe prima pagină a site-ului oficial. Dacă aveți o problemă de sănătate, întrebați medicul înainte.</p>
        </div>
      </section>
    </>
  )
}
