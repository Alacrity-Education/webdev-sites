import type { Metadata } from 'next'

import { services } from '@content/services'
import { Gap, OfferBand, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Transport intern, internațional și agabaritic, însoțire și autorizații pentru transporturi. Doral Steel, Bistrița.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Servicii" lead="Construim soluții personalizate de transport marfă către destinații interne și internaționale." />
      <div className="wrap section-tail">
        {services.map((s) => (
          <section className="split entry" id={s.id} key={s.id}>
            <h2>{s.name}</h2>
            <div className="prose">
              <p>{s.line ?? <>Pentru detalii, sunați la <Tel />.</>}</p>
              {s.id === 'transport-intern' || s.id === 'transport-international' ? <p><a href="/rute">Despre rute</a></p> : null}
              {s.id === 'transport-agabaritic' ? <p><a href="/flota">Imagini cu transporturi</a></p> : null}
              {s.missing && <Gap>{s.missing}</Gap>}
            </div>
          </section>
        ))}
        <section className="split entry" id="cum-lucram">
          <h2>Experiență și profesionalism</h2>
          <div className="prose">
            <p>Discutăm, analizăm, construim, propunem și punem în practică. Asta facem zi de zi, cu pasiune și dedicare.</p>
            <p>Zilnic, atenți la cerințele clienților noștri, diversificăm, punem la dispoziție mai multe opțiuni și adaptăm în funcție de nevoi și condiții, astfel încât aspectele tehnice să susțină calitatea serviciului de transport oferit.</p>
            <p>Pentru fiecare dintre serviciile oferite, punem accent pe siguranța mărfii transportate și pe promptitudinea livrării.</p>
          </div>
        </section>
      </div>
      <OfferBand />
    </>
  )
}
