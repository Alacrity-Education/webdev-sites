import { STATION, TYRES } from '@content/company'
import { CallButton, nb, Phones } from '@/components/Bits'
import { Today } from '@/components/Today'

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-text">
          <h1>Autobuzele din Giurgiu</h1>
          <p className="lead">Liber Trans Com: transport în comun în municipiu, autogară, transport ocazional și vulcanizare.</p>
          <p className="buttons"><a className="btn" href="#program">Programul de azi</a><CallButton line /></p>
        </div>
        <div className="hero-art"><img src="/brand/bus-white.svg" width={1400} height={716} alt="" /></div>
      </div>

      <section className="wrap section" id="program">
        <h2>Programul autobuzelor</h2>
        <Today />
        <p className="more"><a href="/program">Toate cele trei programe, pe o singură pagină</a></p>
        <p><a href="/program#lamuriri">Cum se citesc perechile de ore și mențiunea „DAS”</a></p>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>Ce mai facem</h2>
          <div className="services">
            <div>
              <h3>Transport de persoane</h3>
              <p>Transport ocazional cu autoturism, microbuz, autobuz sau autocar, cu remorcă atașată gratuit, și curse de linie în județ și spre București.</p>
              <a href="/despre-noi#transport">Trasee și mașini</a>
            </div>
            <div>
              <h3>Autogara Giurgiu</h3>
              <p>Peron, coletărie și parcare auto, în {nb(STATION.street)}.</p>
              <a href="/despre-noi#autogara">Serviciile autogării</a>
            </div>
            <div>
              <h3>Vulcanizare</h3>
              <p>De la autoturisme la camioane și utilaje agricole, în {nb(TYRES.street)}.</p>
              <a href="/despre-noi#vulcanizare">Pentru ce vehicule</a>
            </div>
            <div>
              <h3>Excursii și tabere</h3>
              <p>Organizăm transportul, itinerariul, cazarea și mesele festive.</p>
              <a href="/despre-noi#excursii">Ce organizăm</a>
            </div>
          </div>
          <p className="services-note">Firma mai anunță <a href="/despre-noi#bilete-de-avion">bilete de avion</a>, <a href="/despre-noi#consultanta">consultanță gratuită în transporturi de persoane</a> și <a href="/despre-noi#inchirieri-auto">închirieri auto</a>.</p>
          <p className="small services-date">Lista activităților este de pe site-ul oficial, unde nu are dată. Pentru preț, program de lucru și disponibilitate, sunați la <Phones />.</p>
        </div>
      </section>
    </>
  )
}
