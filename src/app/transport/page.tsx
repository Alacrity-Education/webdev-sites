import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { CallButton, Confirm, Gap, PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport: curierat, marfă și persoane',
  description: 'Curierat rapid, transport de marfă până la 3,5 t (complet, grupaj, ADR) și transport de persoane cu autocare și microbuze, intern și internațional.',
}

export default function Transport() {
  return (
    <>
      <PageHead title="Transport" lead="Distanțele nu mai contează, iar confortul este obligatoriu." />
      <div className="wrap section">
        <nav className="jump" aria-label="Pe această pagină">
          <a href="#curierat">Curierat</a><a href="#marfa">Marfă</a><a href="#persoane">Persoane</a>
        </nav>
        <Confirm>Serviciile și mașinile de mai jos sunt cele din 2011.</Confirm>

        <section className="service" id="curierat">
          <div>
            <h2>Curierat</h2>
            <ul>
              <li>Coletărie rapidă, intern și internațional</li>
              <li>Pick-up de la aeroporturi</li>
              <li>Servicii de curier express</li>
              <li>Transport exclusiv, în regim special, pentru persoane și grupuri</li>
              <li>Transporturi ocazionale și servicii express</li>
            </ul>
          </div>
          <Picture photo={photos.courier} eager />
        </section>

        <section className="service" id="marfa">
          <div>
            <h2>Marfă</h2>
            <ul>
              <li>Transport express până la 3,5 t, intern și internațional</li>
              <li>Transport în regim complet sau grupaj, de la 0,5 la 3,5 t, pentru mărfuri generale și textile</li>
              <li>Bare pentru confecții în toate autoutilitarele (9–35 de bare)</li>
              <li>Transporturi dedicate „express freight” pentru industria auto</li>
              <li>Mărfuri periculoase (ADR), cu autoutilitare și camionete</li>
            </ul>
            <h3>Cât încape</h3>
            <dl className="facts">
              <div><dt>Mercedes Sprinter</dt><dd>13–22 m³, 1–2 t</dd></div>
              <div><dt>Camionete MAN</dt><dd>40–48 m³, 3,5 t, lungime 7,5 m</dd></div>
            </dl>
          </div>
          <Picture photo={photos.truck} />
        </section>

        <section className="service" id="persoane">
          <div>
            <h2>Persoane</h2>
            <ul>
              <li>Transport intern și internațional cu autocare și microbuze clasificate la <span className="nb">1*, 2* și 3*</span></li>
              <li>Transport în regim de convenție</li>
              <li>Transporturi turistice și ocazionale</li>
              <li>Transfer de grupuri</li>
            </ul>
            <h3>Câte locuri</h3>
            <dl className="facts">
              <div><dt>Microbuze</dt><dd>16–20 de locuri</dd></div>
              <div><dt>Autocare Setra</dt><dd>30–54 de locuri</dd></div>
            </dl>
          </div>
          <Picture photo={photos.coach} />
        </section>

        <Gap>Tarifele și condițiile de transport.</Gap>
        <p className="buttons"><CallButton /><a className="btn btn-line" href="/contact#oferta">Cereți o ofertă</a></p>
      </div>
    </>
  )
}
