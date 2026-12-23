import React from 'react'
import { Missing, NoPhone, PageHead, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Servicii',
  'Reparații mecanice, electrice și electronice, tinichigerie, vopsitorie, diagnoză și reglaje, tractare și rent a car la Auto-Dom Luduș.',
)

export default function Services() {
  return (
    <>
      <PageHead title="Servicii">
        <p className="lead">Lucrăm pentru autoturisme, autoutilitare, camioane și mașini agricole.</p>
        <Tel className="button" to={company.service}>
          Programări:{' '}
        </Tel>
      </PageHead>

      <section className="wrap split block">
        <div>
          <h2 id="mecanica">Mecanică și electrică</h2>
          <ul className="marks">
            <li>Reparații mecanice</li>
            <li>Reparații electrice</li>
            <li>Reparații electronice</li>
            <li>Diagnoză și reglaje</li>
            <li>Reglaj geometrie</li>
            <li>Piese auto</li>
          </ul>
        </div>
        <Photo name="capota" />
      </section>

      <section className="wrap split block">
        <div>
          <h2 id="caroserie">Tinichigerie și vopsitorie</h2>
          <ul className="marks">
            <li>Reparații de tinichigerie</li>
            <li>Vopsitorie în cabină de vopsit</li>
            <li>Stand propriu de preparare a vopselei</li>
          </ul>
        </div>
        <Photo name="interior" />
      </section>

      <section className="wrap split block">
        <div>
          <h2 id="tractare">Tractare, rent a car și asigurări</h2>
          <ul className="marks">
            <li>Depanare și tractare auto</li>
            <li>Rent a car</li>
            <li>Medierea reparațiilor cu asigurări</li>
          </ul>
          <p>
            Partenerii noștri pentru asigurări sunt pe pagina <a href="/parteneri">Parteneri</a>.
          </p>
          <NoPhone of="tractare și rent a car" />
          <Missing>orele pentru tractare și condițiile de închiriere a mașinilor.</Missing>
        </div>
        <Photo name="platforma" />
      </section>

      <section className="tint">
        <div className="wrap two block">
          <div>
            <h2 id="camioane">Camioane și utilaje agricole</h2>
            <p>
              Reparăm camioane, remorci, semiremorci și utilaje agricole. Sunați înainte
              șeful de service, la <Tel to={company.chief.phone} />, și întrebați unde aduceți vehiculul.
            </p>
          </div>
          <div>
            <h2 id="preturi">Prețuri</h2>
            <p>Cereți prețul la telefon sau la service, pentru mașina și lucrarea dumneavoastră.</p>
            <Missing>tarife și condiții de garanție.</Missing>
          </div>
        </div>
      </section>
    </>
  )
}
