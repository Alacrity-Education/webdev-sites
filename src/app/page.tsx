import React from 'react'
import { Address, Chart, MapLink, Missing, Out, Tel } from '@/components/Bits'
import { pages } from '@/site/company'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>ITP și tahografe la Slatina</h1>
            <p>Inspecție tehnică periodică, service pentru tahografe și reglat direcții, pentru șoferi și transportatori.</p>
            <div className="buttons">
              <Tel className="button">Sunați: </Tel>
              <a className="button plain" href="/contact#adresa">
                Cum ajungeți
              </a>
            </div>
          </div>
          <Chart alt="Desen: diagrama de hârtie a unui tahograf analogic" eager />
        </div>
      </section>

      <section aria-label="Servicii" className="wrap block three">
        <div>
          <h2>Inspecție tehnică periodică</h2>
          <p>Vedeți la cât timp se face ITP pentru autoturisme, autoutilitare, camioane, remorci, motociclete și tractoare.</p>
          <ul className="links">
            <li>
              <a href="/itp">Intervalele ITP</a>
            </li>
            <li>
              <Out href={pages.papers}>Acte necesare ITP</Out>
            </li>
            <li>
              <Out href={pages.validity}>Verifică valabilitatea ITP</Out>
            </li>
          </ul>
        </div>
        <div>
          <h2>Tahografe</h2>
          <p>Montare, verificări periodice, reparații și calibrare pentru tahografe analogice și digitale. Montăm și limitatoare de viteză.</p>
          <ul className="links">
            <li>
              <a href="/tahografe">Toate serviciile pentru tahografe</a>
            </li>
          </ul>
        </div>
        <div id="reglat-directii">
          <h2>Reglat direcții</h2>
          <p>
            Reglăm direcția la autoturisme, autoutilitare și camioane. Verificați geometria roților când schimbați anvelopele, când mașina
            trage într-o parte sau după ce ați lovit o bordură ori o groapă.
          </p>
          <Missing>tariful. Sunați și spuneți ce vehicul aveți.</Missing>
        </div>
      </section>

      <section className="tint">
        <div className="wrap block two">
          <div>
            <h2>Pentru transportatori</h2>
            <p>Găsiți la noi și:</p>
            <ul className="list">
              <li>diagrame și role termosensibile pentru tahograf</li>
              <li>echipament ADR</li>
              <li>bandă reflectorizantă albă și galbenă</li>
              <li>stații radio, antene și amplificatoare</li>
              <li>încălzitoare de cabină, cu piese și reparații</li>
            </ul>
            <a className="button" href="/tahografe#servicii">
              Lista completă
            </a>
          </div>
          <div>
            <h2>Înainte să veniți</h2>
            <p>Sunați ca să aflați programul, tariful și ce acte aduceți.</p>
            <Tel className="big" />
            <Address />
            <p>
              <MapLink />
            </p>
            <Missing>programul de lucru și tarifele.</Missing>
          </div>
        </div>
      </section>
    </>
  )
}
