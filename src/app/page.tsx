import { OFFICIAL, READ, WORK } from '@content/company'
import { Ask, Mail, Source, Tel } from '@/components/Bits'
import { Road, Vehicle } from '@/components/Drawings'

export default function Home() {
  return (
    <>
      <section className="hero">
        <Road />
        <div className="wrap hero-text">
          <h1>Transport rutier de mărfuri în București și în țară</h1>
          <p className="lead">Încărcări complete sau în regim de grupaj, din 2009.</p>
          <Ask />
        </div>
      </section>

      <section className="asphalt">
        <div className="wrap section">
          <h2>Cu ce transportăm</h2>
          <ul className="fleet">
            <li>
              <Vehicle kind="duba" />
              <h3>Dube</h3>
              <p>Marfă până la 1.500 kg, volum interior de aprox. 20–⁠25 m³.</p>
            </li>
            <li>
              <Vehicle kind="prelata" />
              <h3>Mașini cu prelată</h3>
              <p>Marfă până la 1.500 kg. Ca la dube, încărcarea se face doar prin spate.</p>
            </li>
            <li>
              <Vehicle kind="frigorifica" />
              <h3>Frigorifice</h3>
              <p>Temperatură controlată între −20 °C și +12 °C, după tipul camionului.</p>
            </li>
          </ul>
          <p className="buttons"><a className="btn btn-white" href="/servicii#parc-auto">Dimensiuni și capacități</a></p>
          <p className="source">Desene orientative, nu mașinile companiei.</p>
          <Source page="servicii-transport.html">Pagina oficială nu este datată: confirmați cifrele la telefon.</Source>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Ce transportăm</h2>
        <div className="prose">
          <p>Marfă generală, congelată sau refrigerată, efecte personale și textile, în toată țara.</p>
          <p>Marfa poate fi ambalată pe paleți, în cutii sau în colete. Transportăm și utilaje.</p>
          <p>La cerere, venim cu o mașină cu lift hidraulic, iar dacă este cazul, cu manipulant pentru descărcare.</p>
          <p><a href="/servicii">Toate serviciile</a></p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap section split">
          <h2>Cum lucrăm</h2>
          <div>
            <dl className="values">
              <div>
                <dt><a href="/despre-noi#promptitudine">Promptitudine</a></dt>
                <dd>Suntem corecți și punctuali când stabilim timpul necesar pentru transport.</dd>
              </div>
              <div>
                <dt><a href="/despre-noi#siguranta">Siguranță</a></dt>
                <dd>Fiecare vehicul din flotă are localizare prin satelit, 24 de ore din 24, iar marfa este asigurată.</dd>
              </div>
              <div>
                <dt><a href="/despre-noi#suport">Suport profesionist</a></dt>
                <dd>Avem experiență în transportul de marfă și suntem atenți la cerințele dumneavoastră.</dd>
              </div>
            </dl>
            <p className="source sources">
              Surse: <a href={`${OFFICIAL}valorile-in-care-credem.html`}>pagina oficială despre valori</a>; pentru anul 2009,{' '}
              <a href={`${OFFICIAL}despre-noi.html`}>pagina oficială „Despre noi”</a>. Citite la <span className="nowrap">{READ}</span>.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Contact</h2>
        <div className="prose">
          <p className="big"><Tel /></p>
          <p><Mail /></p>
          <p><strong>Punct de lucru:</strong> {WORK[0]}, {WORK[1]}</p>
          <p>Programul nu este publicat: sunați înainte de a veni. <a href="/contact">Toate datele de contact</a></p>
        </div>
      </section>
    </>
  )
}
