import React from 'react'
import { Address, Hours, Prices, Tel } from '@/components/Bits'
import { Lift } from '@/components/Drawings'
import { company } from '@/site/company'

const cards = [
  {
    href: '/service-auto',
    title: 'Service auto',
    text: 'Mecanică, diagnoză computerizată, geometrie, vulcanizare cu azot, acumulatori și climatizare, pentru turisme și utilitare (8+1).',
  },
  {
    href: '/service-rapid',
    title: 'Service rapid',
    text: 'Ulei, plăcuțe de frână, baterie, bujii, anvelope, pană, freon și alte lucrări de întreținere.',
  },
  {
    href: '/itp-auto',
    title: 'ITP auto',
    text: 'Stație ITP clasa a II-a. Defecțiunile găsite la inspecție se repară în același service.',
  },
  {
    href: '/magazin-piese-auto',
    title: 'Magazin piese auto',
    text: 'Piese și accesorii, anvelope, acumulatori, uleiuri și aditivi.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap intro">
          <h1>Service auto, geometrie și ITP în Bacău</h1>
          <p>Verificăm și reparăm turisme și utilitare de orice marcă, în Gherăiești, pe strada Arinilor.</p>
        </div>
        <div className="stage">
          <div className="wrap">
            <Lift />
            <div className="offer">
              <h2>Prețuri</h2>
              <Prices show={['itpCar', 'itpVan', 'geometry']} />
              <p>Confirmați prețul și ora la telefon, înainte să veniți.</p>
              <Tel className="button">Sunați: </Tel>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <h2>Ce facem</h2>
        <ul className="cards">
          {cards.map((c) => (
            <li key={c.href}>
              <h3>
                <a href={c.href}>{c.title}</a>
              </h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tint">
        <div className="wrap two block">
          <div>
            <h2>Când se verifică geometria</h2>
            <p>
              Dați drumul volanului o secundă, pe un drum drept. Dacă mașina trage la dreapta sau la stânga, geometria
              trebuie verificată.
            </p>
            <a className="more" href="/service-auto#geometrie">
              Despre reglarea geometriei
            </a>
          </div>
          <ul className="ticks">
            <li>ați lovit un obstacol</li>
            <li>anvelopele se uzează anormal sau neuniform</li>
            <li>volanul nu revine ușor după viraj</li>
            <li>ați cumpărat un set nou de anvelope</li>
            <li>ați înlocuit o piesă de la suspensie sau direcție</li>
          </ul>
        </div>
      </section>

      <section className="wrap block">
        <h2>Unde ne găsiți</h2>
        <div className="three">
          <div>
            <h3>Adresa</h3>
            <Address />
            <a className="more" href="/contact">
              Cum ajungeți
            </a>
          </div>
          <div>
            <h3>Program</h3>
            <Hours />
            <p>Sunați înainte să veniți.</p>
          </div>
          <div>
            <h3>Telefon și e-mail</h3>
            <p>
              <Tel className="big" />
            </p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
