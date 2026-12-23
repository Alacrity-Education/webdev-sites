import type { Metadata } from 'next'

import { BUSES, LANDLINE, STATION, TYRES } from '@content/company'
import { CallButton, Gap, Mail, nb, PageHead, Phones, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Activitățile Liber Trans Com Giurgiu: transport ocazional și de linie, autogară, vulcanizare, excursii și tabere, bilete de avion, consultanță gratuită.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi" lead="Transport de persoane, autogară și vulcanizare în municipiul Giurgiu." />

      <section className="wrap section about" id="transport">
        <div>
          <h2>Transport de persoane</h2>
          <h3>Transport ocazional</h3>
          <p>Cu autoturism, microbuz, autobuz sau autocar. Remorca se atașează gratuit.</p>
          <h3>Transport turistic</h3>
          <p>Transporturi turistice, intern și internațional. Pentru destinații, sunați la dispecerat.</p>
          <h3>Transport de linie</h3>
          <table className="routes">
            <caption className="sr">Traseele de linie, în afara municipiului</caption>
            <thead><tr><th scope="col">Județean</th><th scope="col">Interjudețean</th></tr></thead>
            <tbody>
              <tr>
                <td><ul><li>Giurgiu – Braniștea</li><li>Giurgiu – Singureni</li></ul></td>
                <td><ul><li>București – Braniștari</li><li>București – Mihai Bravu</li><li>București – Prundu</li><li>București – Băneasa – Pietrele</li></ul></td>
              </tr>
            </tbody>
          </table>
          <p>Întrebați la <Phones /> dacă o cursă circulă și la ce oră.</p>
          <p>Pentru municipiu: <a href="/program">programul liniilor T1–T5</a>.</p>
          <h3>Curse speciale</h3>
          <p>Facem și curse speciale de transport persoane.</p>
        </div>
        <figure>
          <img src={BUSES.url} width={BUSES.width} height={BUSES.height} alt="Autobuz alb văzut din lateral, inscripționat Liber Trans Com, transport intern și internațional" />
        </figure>
      </section>

      <div className="band">
        <div className="wrap section two">
          <section id="autogara">
            <h2>Autogara Giurgiu</h2>
            <p>{nb(STATION.street)}, municipiul Giurgiu. <a href={STATION.map}>Căutați adresa pe Google Maps</a></p>
            <ul>
              <li>servicii de peron</li>
              <li>închiriere de peron</li>
              <li>coletărie</li>
              <li>parcare auto</li>
            </ul>
          </section>
          <section id="vulcanizare">
            <h2>Vulcanizare</h2>
            <p>{nb(TYRES.street)}, municipiul Giurgiu. <a href={TYRES.map}>Căutați adresa pe Google Maps</a></p>
            <ul>
              <li>autoturisme</li>
              <li>camionete și camioane</li>
              <li>vehicule de transport persoane</li>
              <li>utilaje și mașini grele</li>
              <li>utilaje agricole</li>
            </ul>
          </section>
        </div>
      </div>

      <div className="wrap section two">
        <section id="excursii">
          <h2>Excursii și tabere</h2>
          <p>Organizăm excursii și tabere: transport, itinerariu, cazare, mese festive.</p>
        </section>
        <section id="consultanta">
          <h2>Consultanță gratuită</h2>
          <p>Servicii gratuite de consultanță în transporturi de persoane.</p>
        </section>
        <section id="bilete-de-avion">
          <h2>Bilete de avion</h2>
          <p>Pentru detalii, sunați la <Phones />.</p>
        </section>
        </div>

      <div className="wrap section-tail two">
        <section>
          <h2>Date despre firmă</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>S.C. Liber Trans Com S.R.L.</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>J52/15/21.01.2003</dd></div>
            <div><dt>CUI</dt><dd>RO 15146072</dd></div>
            <div><dt>Tel./fax</dt><dd><Tel n={LANDLINE} /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
          </dl>
          </section>
        <section>
          <h2>Cereți detalii</h2>
          <Gap>Tarifele, programul de lucru al autogării și al vulcanizării și lista mașinilor.</Gap>
          <p className="buttons"><CallButton /></p>
        </section>
      </div>
    </>
  )
}
