import React from 'react'
import { Address, Sheet, Tel } from '@/components/Bits'
import { services } from '@/site/services'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Service auto în <span className="nb">Cluj-Napoca</span>, pentru orice marcă</h1>
            <p className="hero-call">
              <Tel className="number">
                <span className="sr">Sunați la </span>
              </Tel>
            </p>
            <Address />
            <p>Sunați înainte de a veni la garaj.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="wheel" fetchPriority="high" height={200} src="/roata-auto.svg" width={200} />
        </div>
      </section>

      <section className="wrap block split">
        <div>
          <h2>Ce să ne spuneți despre mașină</h2>
          <p>Ca să vă putem ajuta la telefon sau prin e-⁠mail, avem nevoie de câteva date. Pregătiți-⁠le înainte să sunați.</p>
        </div>
        <Sheet title="Datele mașinii" />
      </section>

      <section className="tint">
        <div className="wrap block split">
          <div>
            <h2>Servicii</h2>
            <p>Service auto multimarcă, de la diagnoză la vulcanizare.</p>
            <p>
              <a className="more" href="/servicii">
                Vedeți serviciile
              </a>
            </p>
          </div>
          <ul className="lines two">
            {[...services.flatMap((g) => g.items), 'Asistență online'].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap block">
        <h2>Dacă nu cunoaștem modelul, vă îndrumăm către altcineva</h2>
        <p>
          Lucrăm la mașini de orice marcă și prețuim etica profesională. În cazul în care nu avem expertiză pe modelul
          mașinii dumneavoastră, vă vom îndruma către altcineva, pentru că timpul contează la fel de mult pentru noi, cât și
          pentru clienții noștri.
        </p>
        <p>
          <a className="more" href="/despre-noi">
            Despre noi
          </a>
        </p>
      </section>
    </>
  )
}
