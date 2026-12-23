import React from 'react'
import { Address, CallButton, Guarantee, Hours, Photo } from '@/components/Bits'
import { brands, published } from '@/site/company'
import { photos } from '@/site/photos'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          <span className="line before">
            <span>Schimbăm parbrize</span>
          </span>{' '}
          <span className="line after">
            <span>și geamuri auto</span>
          </span>
        </h1>
        <div className="wrap first">
          <div className="intro">
            <p className="lead">
              Parbrize, geamuri laterale și lunete pentru orice tip de autoturism, camion sau autocar, în București.
            </p>
            <p className="buttons">
              <CallButton />
              <a className="button plain" href="/servicii">
                Vedeți serviciile
              </a>
            </p>
            <p>
              MCC AutoGlass a luat ființă în 2008, cu o echipă care avea deja peste <span className="nb">15 ani</span> de
              experiență.
            </p>
          </div>
          <Photo first photo={photos.coupe} />
        </div>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Unde montăm geamul</h2>
          <div className="two">
            <div>
              <h3>La noi, în sectorul 5</h3>
              <Address />
              <Hours />
              <p>
                <a className="more" href="/contact">
                  Telefoane și adresă
                </a>
              </p>
            </div>
            <div>
              <h3>La dumneavoastră</h3>
              <p>
                La cerere, când există condiții, montăm geamurile la domiciliul sau la service-⁠ul dumneavoastră. Pentru acest
                lucru nu percepem nicio taxă.
              </p>
              <p>Service-ul mobil se deplasează în București și în împrejurimi, de comun acord cu dumneavoastră.</p>
              <p className="source">Condiții publicate în {published}. Confirmați-⁠le la telefon.</p>
              <p>
                <a className="more" href="/servicii#la-domiciliu">
                  Despre service-⁠ul mobil
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap block split">
        <div>
          <h2>Garanția montajului</h2>
          <Guarantee />
        </div>
        <Photo photo={photos.adhesive} />
      </section>

      <section className="wrap block two ruled">
        <div>
          <h2>Mărci de parbrize</h2>
          <p>{brands.join(', ')}. Lista este din {published}; întrebați la telefon ce marcă este disponibilă pentru mașina dumneavoastră.</p>
        </div>
        <div>
          <h2>Daune prin asigurare</h2>
          <p>
            Facem decontare directă a daunelor. Sunați înainte, ca să aflați dacă lucrăm cu asigurătorul dumneavoastră și ce
            acte vă trebuie.
          </p>
        </div>
      </section>
    </>
  )
}
