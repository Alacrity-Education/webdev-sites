import React from 'react'
import { Phones, Sign } from '@/components/Bits'
import { Car } from '@/components/Car'
import { Status, Week } from '@/components/Hours'
import { stations } from '@/site/company'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="intro">
            <h1>
              ITP în <span className="nb">Cluj-Napoca,</span> la două stații
            </h1>
            <p>Programările se fac doar la telefon. Alegeți stația și sunați înainte să veniți, în timpul programului.</p>
            <Car />
          </div>
          <div className="gates">
            {stations.map((s) => (
              <section className="gate" key={s.id}>
                <Sign station={s} />
                <div className="door">
                  <Phones station={s} />
                  <Week hours={s.hours} name={`${s.street} ${s.number}`} withStatus />
                  <Status hours={s.hours} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap block two">
        <div>
          <h2>Ce aduceți la inspecție</h2>
          <ul className="lines">
            <li>Cartea de identitate a autovehiculului</li>
            <li>Certificatul de înmatriculare</li>
            <li>Asigurarea obligatorie, valabilă în data inspecției</li>
            <li>Actul de identitate al persoanei care prezintă vehiculul</li>
          </ul>
          <a className="more" href="/documente-necesare">
            Detalii despre documente
          </a>
        </div>
        <div>
          <h2>Cât durează</h2>
          <p>
            Rezervați aproximativ <span className="nb">o oră și jumătate</span>. Puteți lăsa mașina la noi și reveni mai
            târziu după ea.
          </p>
          <a className="more" href="/intrebari">
            Cum se face programarea
          </a>
        </div>
      </section>

      <section className="tint">
        <div className="wrap block two">
          <div>
            <h2>Cât costă</h2>
            <p className="price">
              de la <strong>180 lei</strong>
            </p>
            <p>TVA inclus. Confirmați tariful pentru mașina dumneavoastră la telefon, când vă programați.</p>
            <a className="more" href="/tarife-itp-cluj">
              Tarife ITP
            </a>
          </div>
          <div>
            <h2>Dacă mașina este respinsă</h2>
            <p>
              Aveți dreptul ca în <span className="nb">30 de zile</span>, după reparații, să reveniți la aceeași stație pentru
              re-{'⁠'}verificarea sistemelor reparate.
            </p>
            <a className="more" href="/itp-cluj#respinsa">
              Cum se face re-{'⁠'}verificarea
            </a>
          </div>
        </div>
      </section>

      <section className="wrap block two">
        <div>
          <h2>Ce vehicule verificăm</h2>
          <p>
            Vehicule cu masa maximă autorizată de <span className="nb">3,5 tone</span>, pe benzină, diesel sau GPL, inclusiv
            cele cu tracțiune integrală permanentă 4x4.
          </p>
        </div>
        <div>
          <h2>Pe piață din 2002</h2>
          <p>
            M&amp;V Auto este prezentă pe piața serviciilor auto din anul 2002. Cele două stații sunt în cartierele Gheorgheni
            și Iris.
          </p>
          <a className="more" href="/contact">
            Adresele și programul
          </a>
        </div>
      </section>
    </>
  )
}
