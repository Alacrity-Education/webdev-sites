import React from 'react'
import { Address, Hours, Missing, PageHead, Prices, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'ITP auto',
  'Inspecție tehnică periodică pentru autoturisme și camioane până la 3,5 t, în Bacău, Gherăiești. Telefon ITP 0742 180 355.',
)

export default function Itp() {
  return (
    <>
      <PageHead title="Inspecția tehnică periodică (ITP)">
        <p>
          Stație ITP clasa a II-a, pentru autoturisme și camioane până la <span className="nb">3,5 t</span>.
        </p>
      </PageHead>
      <section className="wrap two block">
        <div>
          <h2>Prețuri ITP</h2>
          <Prices show={['itpCar', 'itpVan']} />
          <p>Confirmați prețul și ora la telefon, înainte să veniți.</p>
          <Tel className="button">Telefon ITP: </Tel>
          <Missing>numărul și data autorizației RAR, actele necesare la inspecție și dacă este nevoie de programare.</Missing>
        </div>
        <div>
          <h2>Dacă se găsește o defecțiune</h2>
          <ol className="steps">
            <li>Mașina este verificată pe linia de ITP.</li>
            <li>Service-ul nostru remediază defecțiunile constatate.</li>
            <li>Mașina este reinspectată, pentru acordarea ITP-ului.</li>
          </ol>
          <p>Reparația și inspecția se fac în același loc, deci câștigați timp.</p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap two block">
          <div>
            <h2>Cine face verificările</h2>
            <p>
              Inspecțiile sunt făcute de specialiștii noștri, pe standuri care permit toate operațiile prevăzute de
              legislație, sub asistența și autorizarea Registrului Auto Român. Cereți autorizația în vigoare.
            </p>
          </div>
          <div>
            <h2>Unde și când</h2>
            <Address />
            <Hours />
            <a className="more" href="/contact">
              Cum ajungeți
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
