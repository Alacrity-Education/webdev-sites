import { cars, photos } from '@content/photos'
import { CallButton, Confirm, Picture } from '@/components/Bits'
import { Offices } from '@/components/Offices'
import { Routes } from '@/components/Routes'

const services = [
  { id: 'curierat', name: 'Curierat', photo: photos.courier, text: 'Coletărie rapidă și curier express, în țară și în străinătate, cu preluare de la aeroporturi.' },
  { id: 'marfa', name: 'Marfă', photo: photos.truck, text: 'Transport express până la 3,5 t, complet sau grupaj: mărfuri generale, textile, industria auto, ADR.' },
  { id: 'persoane', name: 'Persoane', photo: photos.minibus, text: 'Autocare și microbuze pentru convenții cu firme, turism, curse ocazionale și transfer de grupuri.' },
]

export default function Home() {
  return (
    <>
      <div className="hero">
        <Picture photo={photos.convoy} eager />
        <div className="hero-text">
          <h1>Transport de marfă, colete și persoane</h1>
          <p className="lead">Intern și internațional, cu sediul în Brad, județul Hunedoara. Transportăm marfă din 2004.</p>
          <p className="buttons"><CallButton /><a className="btn btn-line" href="/contact#oferta">Cereți o ofertă</a></p>
        </div>
      </div>

      <section className="wrap section">
        <h2>Ce transportăm</h2>
        <Confirm>Serviciile și mașinile prezentate sunt cele din 2011.</Confirm>
        <ul className="services">
          {services.map((s) => (
            <li key={s.id}>
              <Picture photo={s.photo} />
              <h3><a href={`/transport#${s.id}`}>{s.name}</a></h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="band"><div className="wrap section"><Routes /></div></div>

      <section className="wrap section">
        <h2>Rent a car</h2>
        <p className="intro">Ridicați autoturismul de la firmă sau îl primiți la sediul dumneavoastră. Asigurăm și <span className="nb">pick-up</span> de la aeroport.</p>
        <Confirm>Modelele sunt cele din 2011.</Confirm>
        <ul className="car-strip">
          {cars.map((c) => <li key={c.name}><Picture photo={c.photo} /><p>{c.name}</p></li>)}
        </ul>
        <p className="more"><a href="/rent-a-car">Dotări și rezervare</a></p>
      </section>

      <div className="rule"><div className="wrap section"><Offices /></div></div>
    </>
  )
}
