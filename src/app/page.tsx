import { Ask, Call, Write } from '@/components/Bits'
import { Vehicle, type VehicleName } from '@/components/Vehicles'

const convoy: { name: VehicleName; title: string; text: string }[] = [
  { name: 'expres', title: 'Expres', text: '1–8 paleți, 1,5 tone' },
  { name: 'grupaj', title: 'Grupaj', text: 'De la 1 palet la 33 de paleți' },
  { name: 'adr', title: 'ADR', text: 'Mărfuri periculoase' },
  { name: 'frigorific', title: 'Frigorific', text: 'Congelare sau refrigerare' },
]

export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-text">
          <h1>Transport rutier de marfă, de la 1 palet la 33 de paleți</h1>
          <p className="lead">Soluții logistice integrate. Alegeți un partener potrivit pentru afacerea dumneavoastră!</p>
          <p className="buttons"><Call /><Write /></p>
        </div>
        <ul className="convoy">
          {convoy.map((c) => (
            <li key={c.name}>
              <a href={`/servicii#${c.name}`}>
                <Vehicle name={c.name} />
                <span className="plate"><strong>{c.title}</strong><span>{c.text}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section">
        <h2>Expres sau grupaj?</h2>
        <div className="versus">
          <div>
            <h3>Expres, în regim exclusiv</h3>
            <p>Un vehicul rapid doar pentru marfa dumneavoastră, cu doi șoferi dacă distanța o cere.</p>
            <dl className="facts">
              <div><dt>Capacitate</dt><dd>1–8 paleți, 1,5 tone</dd></div>
              <div><dt>Vehicule</dt><dd>autoutilitare sau furgon Peugeot Boxer</dd></div>
              <div><dt>Livrare</dt><dd>door to door sau în depozitul nostru de tranzit</dd></div>
            </dl>
            <p><a className="go" href="/servicii#expres">Despre transportul expres</a></p>
          </div>
          <div>
            <h3>Grupaj</h3>
            <p>Marfa călătorește împreună cu alte mărfuri, ca să reduceți cheltuielile de transport.</p>
            <dl className="facts">
              <div><dt>Capacitate</dt><dd>1–33 de paleți</dd></div>
              <div><dt>Vehicule</dt><dd>autoutilitare și camioane de diferite dimensiuni</dd></div>
              <div><dt>Durată</dt><dd>se calculează după distanță și tonaj</dd></div>
            </dl>
            <p><a className="go" href="/servicii#grupaj">Despre transportul în grupaj</a></p>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Marfă cu cerințe specifice</h2>
          <div className="special">
            <div>
              <h3><a href="/servicii#adr">Mărfuri periculoase (ADR)</a></h3>
              <p>Transport rutier și grupaj, cu capacități de la 1,5 la 20 de tone.</p>
            </div>
            <div>
              <h3><a href="/servicii#frigorific">Frigorific cu congelare</a></h3>
              <p>Pește, carne și alte bunuri congelate, la temperaturi uzuale de <span className="nw">−18/−20 °C</span>.</p>
            </div>
            <div>
              <h3><a href="/servicii#frigorific">Frigorific cu refrigerare</a></h3>
              <p>Pește și carne proaspătă, legume și fructe, la temperatură constantă pe tot drumul.</p>
            </div>
          </div>
        </div>
      </section>

      <Ask />
    </>
  )
}
