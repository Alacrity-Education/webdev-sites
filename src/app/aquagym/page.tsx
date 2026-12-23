import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { aquagym } from '@content/prices'
import { CallButton, Dated, Ext, Head, Prices } from '@/components/Bits'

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
          <p className="note">Program din ianuarie 2026. O ședință are 50 de minute. Rezervările se fac la recepție.</p>
        </div>
        <div>
          <h2>Tarife</h2>
          <Prices items={aquagym} />
          <Dated what="Tarife" call />
        </div>
      </section>
      <section className="band">
        <div className="wrap section prose">
          <h2>Despre aquagym</h2>
          <p>Aquagym (gimnastica în apă) este o metodă ingenioasă de a face mișcare și de a vă relaxa, în același timp.</p>
          <p><strong>Dacă nu știți să înotați, întrebați la recepție înainte de a intra în bazin.</strong></p>
          <p>Dacă aveți o problemă de sănătate, întrebați medicul înainte.</p>
          <p><Ext to="aquagym.html">Mai multe despre aquagym</Ext></p>
        </div>
      </section>
    </>
  )
}
