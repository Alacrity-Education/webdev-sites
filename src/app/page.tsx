import React from 'react'
import { Address, Hours, NoPhone, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo eager name="hala" />
        <div className="hero-text">
          <h1>Service auto în Luduș, din 1991</h1>
          <p className="lead">Reparații mecanice, electrice și electronice, tinichigerie și vopsitorie.</p>
          <Tel className="button big" to={company.service}>
            Programări:{' '}
          </Tel>
          <dl className="where">
            <div>
              <dt>Adresa</dt>
              <dd>
                <Address />
                <a href="/contact">Toate datele de contact</a>
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>
                <Hours />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap block">
        <h2>Ce vehicule reparăm</h2>
        <div className="kinds">
          <div>
            <h3>Autoturisme și utilitare</h3>
            <p>Mecanică, electrică și electronică, diagnoză și reglaje, tinichigerie, vopsitorie.</p>
            <p>
              <a href="/servicii">Toate serviciile</a>
            </p>
          </div>
          <div>
            <h3>Camioane, remorci și utilaje agricole</h3>
            <p>Reparăm și camioane, remorci, semiremorci și mașini agricole. Întrebați la telefon unde aduceți vehiculul.</p>
            <p>
              <Tel to={company.chief.phone}>Șef service: </Tel>
            </p>
          </div>
        </div>
      </section>

      <section className="blue">
        <div className="wrap paint">
          <div>
            <h2>Vopsitorie cu cabină proprie</h2>
            <p>Avem cabină de vopsit și stand propriu de preparare a vopselei. Facem și reparații de tinichigerie.</p>
            <p>
              <a href="/servicii#caroserie">Tinichigerie și vopsitorie</a>
            </p>
          </div>
          <Photo name="cabina" />
          <Photo name="vopsitor" />
        </div>
      </section>

      <section className="wrap split block">
        <Photo name="platforma" />
        <div>
          <h2>Dacă mașina nu mai merge</h2>
          <p>
            Oferim depanare și tractare auto, precum și mașini de închiriat (rent a car).
          </p>
          <NoPhone of="tractare și rent a car" />
          <p>Ne ocupăm și de medierea reparațiilor cu asigurări.</p>
          <p>
            <a href="/servicii#tractare">Tractare, rent a car și asigurări</a>
          </p>
        </div>
      </section>
    </>
  )
}
