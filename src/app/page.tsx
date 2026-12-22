import React from 'react'
import { Address, Hours, MapLink, Photo, Route, Tel } from '@/components/Bits'
import { company, makes } from '@/site/company'
import type { PhotoName } from '@/site/photos'

const services: { title: string; text: string; href: string; photo: PhotoName }[] = [
  {
    title: 'Autocamioane',
    text: 'Cabină și șasiu, tinichigerie și vopsitorie, motor, transmisie, frâne, suspensie, electric, întreținere.',
    href: '/service#autocamioane',
    photo: 'cabina-rabatata',
  },
  {
    title: 'Remorci și semiremorci',
    text: 'Revizie și reparații, indiferent de marcă: sudură, vopsire, structură, podele la semiremorci frigotehnice.',
    href: '/service#remorci',
    photo: 'hala-semiremorca',
  },
  {
    title: 'Autoturisme',
    text: 'Întreținere și reparații pentru firme cu parc auto și pentru persoane fizice.',
    href: '/service#autoturisme',
    photo: 'autoutilitara',
  },
  {
    title: 'Reparații pe asigurare',
    text: 'Atelierul ține legătura cu asigurătorul și cu furnizorul de piese.',
    href: '/service#asigurare',
    photo: 'reparatie-cabina',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Service de camioane în Gilău, la ieșirea de pe autostradă</h1>
          <p>Reparăm autocamioane, remorci și autoturisme. Dacă ați rămas în drum, vă tractăm la orice oră.</p>
          <div className="buttons">
            <Tel className="button" to={company.towing}>
              Tractare:{' '}
            </Tel>
            <a className="button plain" href="#drum">
              Cum ajungeți
            </a>
          </div>
        </div>
        <Photo eager name="cap-tractor" sizes="(min-width: 900px) 58vw, 100vw" />
      </section>

      <section aria-label="Pe scurt" className="wrap facts">
        <div>
          <h2>Tractări</h2>
          <p>Tractare și asistență tehnică pe traseu, <span className="nb">non-stop</span>.</p>
          <Tel className="big" to={company.towing} />
        </div>
        <div>
          <h2>Adresa</h2>
          <Address />
          <MapLink />
        </div>
        <div>
          <h2>Program</h2>
          <Hours />
        </div>
      </section>

      <section className="tint" id="drum">
        <div className="wrap split">
          <div>
            <h2>Cum ajungeți</h2>
            <Route />
          </div>
          <figure>
            <Photo name="atelier-langa-autostrada" sizes="(min-width: 900px) 560px, 100vw" />
            <figcaption>Hala atelierului, văzută de pe marginea drumului. Fotografie din 2012.</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap block">
        <h2>Ce reparăm</h2>
        <ul className="cards">
          {services.map((s) => (
            <li key={s.title}>
              <Photo name={s.photo} sizes="(min-width: 1100px) 290px, (min-width: 600px) 50vw, 100vw" />
              <h3>
                <a href={s.href}>{s.title}</a>
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block makes-block">
        <h2>Mărci de camioane</h2>
        <ul className="makes">
          {makes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p>Remorcile și semiremorcile se repară indiferent de marcă.</p>
      </section>

      <section className="tint">
        <div className="wrap two">
          <div>
            <h2>Piese</h2>
            <p>
              Atelierul vinde și piese. Listele publicate, din mai 2012, sunt pentru Volvo FH 12 și Volvo FL 618, cu denumire
              și cod, fără prețuri. Pentru preț și stoc, sunați.
            </p>
            <a className="button plain" href="/vanzari-piese">
              Căutați o piesă
            </a>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="lines">
              <li>
                <Tel to={company.office}>Telefon: </Tel>
              </li>
              <li>
                <Tel to={company.towing}>Mobil și tractări: </Tel>
              </li>
              <li>
                <Tel to={company.mobile}>Mobil: </Tel>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
