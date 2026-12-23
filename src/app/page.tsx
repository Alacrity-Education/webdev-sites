import { COACH_SEATS, MINIBUS_SEATS, PHONE_HOURS, PLACES } from '@content/company'
import { hero, minibus, onRoute, seats } from '@content/photos'

import { CallButton, Facebook, Mail, PhoneFirst, Picture, Stripe, Tel } from '@/components/Bits'
import { Network } from '@/components/Network'
import { LineList } from '@/components/Timetable'

export default function Home() {
  return (
    <>
      <div className="hero">
        <Picture photo={hero} eager sizes="100vw" />
        <Stripe />
      </div>
      <div className="wrap intro">
        <div>
          <h1>Transport de persoane din <span className="nowrap">Satu Mare</span>, Carei și Tășnad</h1>
          <p className="lead">Curse regulate în județul Satu Mare. Microbuze și autocare pentru grupuri, evenimente și excursii.</p>
        </div>
        <div className="intro-call">
          <p className="buttons"><CallButton /> <a className="btn btn-line" href="/program">Vedeți programul curselor</a></p>
          <p className="small">Telefon: {PHONE_HOURS}</p>
        </div>
      </div>

      <section className="band">
        <div className="wrap section routes">
          <div>
            <h2>Curse regulate</h2>
            <PhoneFirst />
            <LineList page="/program" />
          </div>
          <Network />
        </div>
      </section>

      <section className="wrap section hire">
        <Picture photo={seats} />
        <div className="flow">
          <h2>Transport ocazional</h2>
          <p>Pentru evenimente speciale, călătorii de afaceri și de agrement, delegații, conferințe, tabere școlare, tururi și excursii.</p>
          <dl className="seats">
            <div><dt>Microbuze</dt><dd>{MINIBUS_SEATS} de locuri</dd></div>
            <div><dt>Autocare</dt><dd>{COACH_SEATS} de locuri</dd></div>
          </dl>
          <p className="buttons"><a className="btn btn-line" href="/transport-ocazional">Cereți o ofertă</a></p>
        </div>
      </section>

      <section className="wrap section-tail">
        <h2>Flota</h2>
        <div className="pair">
          <Picture photo={minibus} />
          <Picture photo={onRoute} />
        </div>
        <p><a href="/flota">Toate fotografiile</a></p>
      </section>

      <section className="band">
        <div className="wrap section contact-row">
          <h2>Contact</h2>
          <div className="flow">
            <p className="big"><Tel /></p>
            <p>{PHONE_HOURS}</p>
            <p><Mail /></p>
          </div>
          <div className="flow">
            {PLACES.map((p) => <p key={p.label}><strong>{p.label}</strong><br />{p.street}, {p.town}</p>)}
            <p>Noutăți: <Facebook /></p>
          </div>
        </div>
      </section>
    </>
  )
}
