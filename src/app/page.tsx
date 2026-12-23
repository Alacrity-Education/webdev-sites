import { FAX, LANDLINE, OFFICE, PHONE } from '@content/company'
import { TRADE_CENTER, TRUCK } from '@content/photos'
import { TRUCKS } from '@content/transport'
import { Ask, Mail, nb, Picture, Tel } from '@/components/Bits'
import { Departures } from '@/components/Departures'
import { RouteMap } from '@/components/RouteMap'

export default function Home() {
  return (
    <>
      <div className="hero">
        <RouteMap />
        <div className="wrap hero-text">
          <h1>Transport național și internațional de marfă</h1>
          <p className="lead">Transport rutier către toate țările UE, în special către cele din Europa de Est. Încărcări complete, parțiale și groupage între Italia și România.</p>
          <Ask />
        </div>
      </div>

      <section className="wrap section">
        <h2>Plecări Italia–România</h2>
        <Departures />
      </section>

      <section className="band">
        <div className="wrap section split">
          <Picture p={TRUCK} className="slant truck" />
          <div className="stack">
            <h2>Cu ce transportăm</h2>
            <ul className="plain">{TRUCKS.map((t) => <li key={t.name}><strong>{t.name}.</strong> {t.text}</li>)}</ul>
            <p><a className="go" href="/transport-national-si-international">Transport național și internațional</a></p>
          </div>
        </div>
      </section>

      <section className="wrap section narrow stack">
        <h2>Experiență în transportul feroviar</h2>
        <p className="lead">Cunoaștem piața internă și internațională a transporturilor feroviare de mărfuri. Putem fi interfața dumneavoastră cu furnizorii de transport și de manevră și putem negocia în numele dumneavoastră, cu transparență totală.</p>
        <p><a className="go" href="/prezentare">Cum lucrăm</a></p>
      </section>

      <section className="wrap section-tail split">
        <div className="stack">
          <h2>Biroul din Oradea</h2>
          <p>{nb(OFFICE.street)}, {OFFICE.place}</p>
          <p className="big"><Tel n={PHONE} /></p>
          <p>Telefon: <Tel n={LANDLINE} /><br />Fax: {nb(FAX)}<br />E-mail: <Mail /></p>
          <p><a className="go" href="/contact">Date de contact și hartă</a></p>
        </div>
        <Picture p={TRADE_CENTER} className="slant building" />
      </section>
    </>
  )
}
