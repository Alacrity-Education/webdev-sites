import React from 'react'
import { Address, Mail, MapLink, Tel } from '@/components/Bits'
import { InspectionLane, TowTruck } from '@/components/Vehicles'
import { WeekHours } from '@/components/WeekHours'
import { makes } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { services } from '@/site/services'

export const metadata = pageMeta(
  'Roll Serv: service auto, ITP și tractări în județul Buzău',
  'Reparații auto, tinichigerie, vopsitorie, stație ITP, tractări și piese la Gura Câlnăului, județul Buzău. Telefon 0238 710 848.',
)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Service auto, ITP și tractări în județul Buzău</h1>
          <div className="hero-text flow">
            <p>Reparăm, vopsim și verificăm mașini la Gura Câlnăului, comuna Vadu Pașii.</p>
            <div className="buttons">
              <Tel className="button">Sunați: </Tel>
              <a className="button plain" href="/servicii">
                Vedeți serviciile
              </a>
            </div>
          </div>
          <TowTruck />
        </div>
      </section>

      <section className="wrap block flow">
        <h2>Stație ITP, de la autoturisme la semiremorci</h2>
        <p>
          Linia noastră de inspecție tehnică periodică este acreditată RAR. Cereți autorizația în vigoare. Verificăm și
          eficiența frânelor, farurile și noxele.
        </p>
        <InspectionLane />
        <p>
          <a className="more" href="/itp">
            Ce acte aduceți la ITP
          </a>
        </p>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Servicii</h2>
          <ul className="services">
            {services.map((s) => (
              <li key={s.id}>
                <h3>
                  <a href={s.href}>{s.title}</a>
                </h3>
                <p>{s.short}</p>
              </li>
            ))}
            <li>
              <h3>
                <a href="/piese">Piese auto</a>
              </h3>
              <p>Piese auto noi. Comandați prin telefon sau e-mail.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="wrap block split">
        <div className="flow">
          <h2>Despre noi</h2>
          <p>
            Avem o experiență de peste 20 de ani în domeniu și un service dotat cu utilaje moderne. Suntem autorizați de
            Ministerul Transporturilor, prin Registrul Auto Român, pentru operațiuni de service auto și comerț cu piese de
            schimb. Cereți autorizațiile în vigoare.
          </p>
          <p>Piesele de schimb și reparațiile făcute în service au garanție conform legislației în vigoare.</p>
          <h3>Mărci pentru care avem experiență</h3>
          <p>{makes}.</p>
        </div>
        <div className="flow">
          <h2>Program</h2>
          <WeekHours />
          <h3>Adresa</h3>
          <Address />
          <p>
            <MapLink />
          </p>
          <p>
            <Tel>Telefon: </Tel>
            <br />
            <Mail />
          </p>
        </div>
      </section>
    </>
  )
}
