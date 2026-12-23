import React from 'react'
import { Photo, PlaceFacts, Tel, TownMap } from '@/components/Bits'
import { phones, works } from '@/site/company'

export default function Home() {
  return (
    <>
      <picture className="front">
        <source height={847} media="(max-width: 699.98px)" srcSet="/foto/cladire-telefon.webp" width={960} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Clădire gri cu firmele „Piese auto” și „Service auto”, vitrine și scară la intrare"
          fetchPriority="high"
          height={683}
          sizes="100vw"
          src="/foto/cladire-1440.webp"
          srcSet="/foto/cladire-960.webp 960w, /foto/cladire-1440.webp 1440w, /foto/cladire-1920.webp 1920w"
          width={1920}
        />
      </picture>
      <div className="head home">
        <span aria-hidden="true" className="stripes" />
        <div className="wrap">
          <h1>Piese auto, service și ITP în Bistrița</h1>
          <p>ITP-⁠ul și service-⁠ul sunt pe Lucian Blaga. Magazinul de piese este pe Grigore Bălan.</p>
        </div>
      </div>

      <section className="wrap where">
        <TownMap />
        <div>
          <h2>ITP și service auto</h2>
          <PlaceFacts of="service" />
        </div>
        <div>
          <h2>Magazin de piese</h2>
          <PlaceFacts of="shop" />
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <h2>Service auto</h2>
          <ul className="list columns">
            {[...works.repairs, ...works.checks].map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <div className="buttons after">
            <Tel className="button" to={phones.service}>
              Service:{' '}
            </Tel>
            <a className="button plain" href="/service-auto">
              Toate telefoanele service-⁠ului
            </a>
          </div>
        </div>
      </section>

      <section className="wrap split flip">
        <div>
          <h2>Inspecție tehnică periodică</h2>
          <p>
            Pentru autoturisme și autoutilitare până la <span className="nb">3,5 tone</span>, pe benzină, GPL sau diesel, și
            pentru autovehicule cu tracțiune 4×4 permanentă.
          </p>
          <div className="buttons">
            <Tel className="button" to={phones.itp}>
              ITP:{' '}
            </Tel>
            <a className="button plain" href="/itp">
              Despre ITP
            </a>
          </div>
        </div>
        <Photo name="itp" />
      </section>

      <section className="dark">
        <div className="wrap split">
          <div>
            <h2>Căutați o piesă?</h2>
            <p>
              Pregătiți marca, modelul, anul fabricației, cilindreea, puterea și seria de șasiu. Codul scris pe piesă ajută și
              el.
            </p>
          </div>
          <div className="buttons">
            <a className="button" href="/cerere-oferta">
              Cum cereți o ofertă
            </a>
            <Tel className="button plain" to={phones.shop}>
              Magazin:{' '}
            </Tel>
          </div>
        </div>
      </section>
    </>
  )
}
