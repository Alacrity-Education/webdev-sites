import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { OfferBand, PageHead, Pic } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Casa de expediții',
  description: 'Paul Trans organizează transport rutier de marfă în Europa, cu camioane proprii și cu o rețea de colaboratori. Tipuri de camioane, rute, asigurare și externalizare.',
}

const routes: [string, string][] = [
  ['Între România și vestul sau centrul Europei', 'Spania, Franța, Italia, Germania, Belgia, Olanda, Anglia, Cehia, Ungaria, Polonia'],
  ['Între România și estul sau sudul Europei', 'Bielorusia, Ucraina, Rusia, Serbia, Kosovo, Macedonia, Grecia, Turcia'],
  ['Între România și Asia Centrală sau Caucaz', 'Kazahstan, Uzbekistan, Georgia'],
  ['Între Italia și', 'Spania, Franța, Anglia, Germania, Belgia, Olanda, Kazahstan, Uzbekistan'],
  ['Între Spania și', 'Franța, Germania, Belgia, Olanda, Slovacia, Cehia, Anglia, Kazahstan, Uzbekistan'],
  ['Între Franța și', 'Kazahstan, Uzbekistan'],
]

export default function Page() {
  return (
    <>
      <PageHead title="Casa de expediții" lead="Organizăm transport rutier de marfă în toată Europa, în Uniunea Europeană și în afara ei, cu camioanele noastre și cu o rețea de colaboratori." />
      <div className="wrap section detail">
        <div className="prose">
          <section className="block">
            <h2>Ce facem pentru dvs.</h2>
            <p>Coordonatorii de transport analizează fiecare solicitare și propun o soluție pentru ea. Pot vorbi cu clienții dvs. din străinătate în limba lor.</p>
            <p>Încărcăm marfa și o livrăm direct la clientul dvs., din ușă în ușă.</p>
            <p>Organizăm și <a href="/servicii-transport/agabaritic">transport agabaritic, greu și special</a>: utilaje agricole, industriale, miniere și de construcții, rezervoare și alte obiecte care depășesc dimensiunile obișnuite.</p>
          </section>
          <section className="block">
            <h2>Camioane</h2>
            <ul>
              <li>camioane cu prelată, dube, jumbo, megatrailer și frigorifice</li>
              <li>sarcină utilă de 20–24 de tone și înălțime de până la 3 metri</li>
              <li>sarcină utilă de 3,5 tone și lungime de 7,20 metri</li>
            </ul>
          </section>
          <section className="block" id="rute">
            <h2>Rute</h2>
            <p>Transportăm în ambele sensuri, inclusiv pe rute interne în România. Lista nu este completă; pentru altă rută, sau dacă nu știți dacă o rută este deschisă acum, întrebați⁠-⁠ne.</p>
            <dl className="facts stacked">{routes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>
          <section className="block" id="asigurare">
            <h2>Asigurarea mărfii</h2>
            <p>Marfa este acoperită de asigurarea CMR. În ianuarie 2018, firma avea în plus o asigurare globală de 1,5 milioane de euro, pentru transport rutier, aerian, naval sau multimodal.</p>
            <p>Cereți polița în vigoare împreună cu oferta.</p>
          </section>
          <section className="block" id="externalizare">
            <h2>Externalizarea transportului și a logisticii</h2>
            <p>Putem prelua transportul, depozitarea și distribuția unei firme, ca ea să se ocupe de activitatea de bază.</p>
            <ul>
              <li>preluăm flota existentă, inclusiv contractele de leasing</li>
              <li>primim și instruim șoferii în echipa noastră</li>
              <li>analizăm nevoile de transport și optimizăm cursele</li>
              <li>dvs. vedeți costurile și eficiența serviciului</li>
            </ul>
          </section>
        </div>
        <aside><Pic photo={photos.krone} eager className="tall" /><Pic photo={photos.inside} className="portrait" /></aside>
      </div>
      <OfferBand />
    </>
  )
}
