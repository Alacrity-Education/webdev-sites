import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { Head, Order, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Darom Eurosat este o companie cu capital integral privat, cu activitate principală în transportul rutier de marfă.',
}

export default function About() {
  return (
    <>
      <Head title="Despre noi" lead="Darom Eurosat este o companie cu capital integral privat. Activitatea noastră principală este transportul de marfă." />
      <section className="section wrap beside">
        <Picture photo={photos.building} eager />
        <div>
          <h2>Cum lucrăm</h2>
          <p>Suntem o echipă tânără și dinamică, cu experiență în transporturi. Ne sprijinim pe un sistem de management performant și pe mijloace moderne de control.</p>
          <p>Răspundem prompt la cererile clienților și căutăm pentru fiecare soluția potrivită. Ne dorim parteneriate solide, nu doar curse.</p>
        </div>
      </section>
      <section className="section band">
        <div className="wrap split">
          <h2>Unde transportăm</h2>
          <div>
            <p>Lucrăm în trafic intern și internațional, pe rute din toată Europa. La cerere mergem și în țări precum Uzbekistan, Iran sau Irak.</p>
            <p>Transporturile respectă prevederile CMR și sunt asigurate la 100.000 EUR. Dacă este nevoie, valoarea se poate suplimenta. Confirmați la telefon ruta și asigurarea.</p>
          </div>
        </div>
      </section>
      <section className="section wrap split">
        <h2>Cu ce transportăm</h2>
        <div>
          <p>Avem camioane proprii pentru marfă generală, frigorifică, agabaritică sau ADR, inclusiv mega și cu prelată. <a href="/parc-auto">Vedeți parcul auto</a>.</p>
          <p>Pe lângă transport, avem un <a href="/servicii#logistica">depozit de 350 mp</a> și un <a href="/servicii#service">service pentru autotractoare și semiremorci</a>.</p>
        </div>
      </section>
      <Order />
    </>
  )
}
