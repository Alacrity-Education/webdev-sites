import { EASYAWB } from '@content/company'
import { speeds } from '@content/services'
import { Branches, Ext, Source, TrackButton } from '@/components/Bits'
import { CoverageMap } from '@/components/CoverageMap'
import { HolidaySchedule } from '@/components/HolidaySchedule'
import { Prices } from '@/components/Prices'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>Curier rapid în Transilvania</h1>
            <p className="lead">Ridicăm și livrăm plicuri și colete ușă în ușă, în 15 județe din Transilvania și din vest.</p>
            <p className="buttons"><TrackButton /> <a className="btn btn-line" href="/contact">Trimite un colet</a></p>
            <p className="hero-note">
              Pentru urmărire aveți nevoie de numărul scrisorii de transport.
              Clienții cu cont fac scrisorile în <Ext href={EASYAWB}>EasyAWB</Ext>.
            </p>
          </div>
          <div className="hero-map">
            <svg className="bat" viewBox="83.4 129 578.2 519.4" aria-hidden="true"><use href="/brand/liliac.svg#liliac" /></svg>
            <CoverageMap />
          </div>
        </div>
      </section>

      <HolidaySchedule picture />

      <section className="dark">
        <div className="wrap section">
          <h2>Cât durează livrarea</h2>
          <ul className="speeds">
            {speeds.map((s) => (
              <li key={s.name}>
                <p className="figure">{s.figure}<small> {s.unit}</small></p>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="buttons"><a className="btn btn-yellow" href="/acoperire">Localitățile de pe hartă</a></p>
          <Source page="pagini/acoperire.html">Cele 15 județe sunt enumerate în condițiile generale din 30 octombrie 2024.</Source>
        </div>
      </section>

      <section className="wrap section two">
        <div>
          <h2>Cât costă</h2>
          <p className="intro">Tarife fără TVA, așa cum le publică firma. Pagina oficială nu este datată: confirmați prețul la telefon.</p>
          <p className="buttons"><a className="btn" href="/tarife">Cum se calculează greutatea</a></p>
          <Source page="pagini/tarife.html" />
        </div>
        <Prices />
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Contact</h2>
          <Branches />
          <p className="source">Orarul obișnuit. De sărbători, programul este diferit: sunați înainte de a veni.</p>
          <Source page="pagini/contact.html" />
        </div>
      </section>
    </>
  )
}
