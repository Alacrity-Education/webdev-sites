import { COACH_SEATS, MINIBUS_SEATS, official } from '@content/company'
import { coachCard, hero, minibusCard, station } from '@content/photos'
import { CallButton, OfferMail, Picture, Source, Timetable } from '@/components/Bits'

export default function Home() {
  return (
    <>
      <div className="hero">
        <Picture photo={hero} eager className="hero-photo" />
        <div className="hero-text">
          <h1>Închirieri de autocare și microbuze în Câmpia Turzii</h1>
          <p className="lead">Curse ocazionale în țară și în străinătate, pentru grupuri de până la 56 de persoane într-un autocar.</p>
          <p className="buttons"><CallButton /> <OfferMail /></p>
          <p><a className="on-yellow" href="#autogara">Orarul curselor Daghemana</a></p>
        </div>
      </div>

      <section className="wrap section">
        <h2>Câte persoane sunteți?</h2>
        <ul className="cards">
          <li>
            <Picture photo={minibusCard} />
            <h3>Microbuz</h3>
            <p><strong className="seats">{MINIBUS_SEATS}</strong> de persoane</p>
            <p><a href="/parc-auto#microbuze">Fotografii cu microbuzele</a></p>
          </li>
          <li>
            <Picture photo={coachCard} />
            <h3>Autocar</h3>
            <p><strong className="seats">{COACH_SEATS}</strong> <span className="nowrap">de persoane</span></p>
            <p><a href="/parc-auto#autocare">Fotografii cu autocarele</a></p>
          </li>
        </ul>
        <Source pages={[official.fleet]} />
      </section>

      <section className="band" id="autogara">
        <div className="wrap section">
          <h2>Orarul curselor Daghemana</h2>
          <Timetable />
          <p className="more"><a href="/autogara">Autogara: adresă și detalii despre orar</a></p>
          <Source pages={[official.station]} />
        </div>
      </section>

      <section className="wrap section about">
        <div>
          <h2>Transport de persoane din anul 2000</h2>
          <p>Daghemana a început cu 5 autobuze și și-a reînnoit parcul în 2007–2008. Firma administrează Autogara din Câmpia Turzii și deservește comunele din jurul orașului.</p>
          <p><a href="/despre-noi">Despre noi</a></p>
          <Source pages={[official.about]} />
        </div>
        <Picture photo={station} className="own-size" />
      </section>
    </>
  )
}
