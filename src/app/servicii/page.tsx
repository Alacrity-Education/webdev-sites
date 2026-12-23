import type { Metadata } from 'next'

import { Ask, Gap, PageHead } from '@/components/Bits'
import { Vehicle } from '@/components/Vehicles'

export const metadata: Metadata = {
  title: 'Servicii de transport',
  description: 'Transport expres sau exclusiv, grupaj de la 1 palet la 33 de paleți, mărfuri periculoase ADR și transport frigorific cu congelare sau refrigerare.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Servicii" lead="Transport expres, grupaj, mărfuri ADR și transport frigorific." />

      <div className="wrap services">
        <section id="expres" className="service">
          <div className="scene"><Vehicle name="expres" /></div>
          <div className="prose">
            <h2>Transport de mărfuri generale în regim exclusiv sau expres</h2>
            <p>Folosim mijloace de transport rapide, cu doi șoferi dacă este nevoie, în funcție de distanța rutei.</p>
            <p>La cererea dumneavoastră, transportăm marfa door to door sau în depozitul de tranzit al firmei.</p>
            <dl className="facts">
              <div><dt>Vehicule</dt><dd>autoutilitare sau furgon Peugeot Boxer</dd></div>
              <div><dt>Capacitate</dt><dd>1–8 paleți, 1,5 tone</dd></div>
              <div><dt>Timp de tranzit</dt><dd>24 h pentru aproape orice destinație; confirmați termenul la telefon</dd></div>
            </dl>
          </div>
        </section>

        <section id="grupaj" className="service">
          <div className="scene"><Vehicle name="grupaj" /></div>
          <div className="prose">
            <h2>Transport de mărfuri generale în regim de grupaj</h2>
            <p>Alegeți grupajul ca să reduceți cheltuielile de transport. Folosim autoutilitare și camioane de diferite dimensiuni și volume.</p>
            <dl className="facts">
              <div><dt>Capacitate</dt><dd>de la 1 palet la 33 de paleți</dd></div>
              <div><dt>Timp de tranzit</dt><dd>în funcție de distanță și de tonajul mărfii</dd></div>
              <div><dt>Asigurare</dt><dd>mărfurile sunt asigurate pe toată durata transportului</dd></div>
              <div><dt>Asigurare CMR</dt><dd>50.000 de euro; se poate suplimenta la cerere, în funcție de tipul și valoarea mărfii. Confirmați suma la telefon.</dd></div>
            </dl>
          </div>
        </section>

        <section id="adr" className="service">
          <div className="scene"><Vehicle name="adr" /></div>
          <div className="prose">
            <h2>Mărfuri periculoase (ADR)</h2>
            <p>Oferim transport rutier și grupaj de mărfuri ADR, cu vehicule de diferite capacități:</p>
            <dl className="facts">
              <div><dt>1,5 tone</dt><dd>autoutilitare</dd></div>
              <div><dt>3,5 tone</dt><dd>camionete</dd></div>
              <div><dt>20 de tone</dt><dd>camioane cu prelată sau dubă cu temperatură controlată</dd></div>
            </dl>
            <p>Acordul european ADR stabilește 9 clase de substanțe periculoase în transport.</p>
          </div>
        </section>

        <section id="frigorific" className="service">
          <div className="scene"><Vehicle name="frigorific" /></div>
          <div className="prose">
            <h2>Transport frigorific</h2>
            <h3>Cu congelare</h3>
            <p>Pentru bunuri congelate, cum sunt peștele și carnea congelată, la temperaturi uzuale de <span className="nw">−18/−20 °C</span>.</p>
            <h3>Cu refrigerare</h3>
            <p>Pentru bunuri care au nevoie doar de răcire și de o temperatură constantă pe întreaga durată a transferului: pește proaspăt, carne proaspătă, carcase de animale, legume, fructe.</p>
          </div>
        </section>

        <Gap>țările și rutele pe care transportă.</Gap>
      </div>

      <Ask />
    </>
  )
}
