import React from 'react'
import { Address, Map, Photo, Smart2, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { services } from '@/site/services'

const tacho = [
  { title: 'Verificare', text: 'Tahografe analogice, modulare, digitale și inteligente' },
  { title: 'Montaj', text: 'Tahografe inteligente și digitale: Continental VDO, Siemens VDO, EFAS3, EFAS4' },
  { title: 'Reparații', text: 'În garanție și post-garanție' },
  { title: 'Carduri', text: 'Descărcări de carduri de tahograf, vânzare de cititoare de carduri și tahografe' },
  { title: 'Piese', text: 'Piese de schimb pentru 1318, 1319, 1324, EGK100, Stoneridge 2400 și 8400, impulsoare' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Verificare, montaj și service pentru tahografe</h1>
            <p>
              La Timișoara, pe Strada Chimiștilor <span className="nb">nr. 2</span>. Lucrăm și cu limitatoare de viteză și
              încălzitoare de cabină.
            </p>
            <p className="label">Programări</p>
            <div className="buttons">
              {company.phones.map((p) => (
                <Tel className="button light" key={p.show} to={p} />
              ))}
            </div>
          </div>
          <div className="disc">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Desen: diagramă de tahograf analogic, cu vitezele unei zile de condus trasate cu roșu"
              fetchPriority="high"
              height={1000}
              src="/diagrama.svg"
              width={1000}
            />
          </div>
        </div>
      </section>

      <section className="wrap block">
        <h2>Ce facem la tahografe</h2>
        <div className="tacho">
          <dl className="rows">
            {tacho.map((t) => (
              <div key={t.title}>
                <dt>{t.title}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
          <div className="side">
            <Photo alt="Tahograf digital VDO cu bon tipărit" height={342} name="vdo-dtco" width={984} />
            <a className="more" href="/produse">
              Vedeți tahografele și piesele
            </a>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Tahografele smart 2: termene</h2>
          <Smart2 />
        </div>
      </section>

      <section className="wrap block">
        <h2>Alte echipamente pentru transport rutier</h2>
        <ul className="others">
          {services.slice(1).map((s) => (
            <li key={s.id}>
              <a href={`/servicii#${s.id}`}>{s.title}</a>
              <span>{s.short}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block place">
        <div>
          <h2>Unde ne găsiți</h2>
          <Address />
          <p>În fosta autobază de pe Calea Buziașului. Sunați înainte să veniți, ca să stabiliți ora.</p>
          <a className="more" href="/contact">
            Toate datele de contact
          </a>
        </div>
        <Map />
      </section>
    </>
  )
}
