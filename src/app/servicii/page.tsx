import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Call, Gap, PageHead } from '@/components/Bits'
import { Air, Road, Sea, Storage } from '@/components/Drawings'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Soluții de depozitare, transport maritim (FCL și LCL), transport rutier și transport aerian de marfă, prin Amex Logistic, Bragadiru.',
}

const Service = ({ id, title, art, children }: { id: string; title: string; art: ReactNode; children: ReactNode }) => (
  <section className="service" id={id}>
    <div className="service-art">{art}</div>
    <div><h2>{title}</h2>{children}</div>
  </section>
)

export default function Services() {
  return (
    <>
      <PageHead title="Servicii" lead="Livrăm oriunde în Europa și în SUA. Cu o singură rezervare, colectăm expedierea de la locația dvs. și o urmărim până la livrare." />
      <div className="wrap services">
        <Service id="depozitare" title="Soluții de depozitare" art={<Storage />}>
          <p>Vă depozităm bunurile și asigurăm transportul lor mai departe, rutier, maritim sau aerian.</p>
          <p>Dacă apelați prima dată la un astfel de serviciu, vă ghidăm să alegeți soluția potrivită pentru marfa dvs.</p>
          <Gap>adresa depozitului, suprafața și condițiile de păstrare a mărfii.</Gap>
        </Service>
        <Service id="maritim" title="Transport maritim" art={<Sea />}>
          <p>Relațiile noastre pe termen lung cu liniile de transport maritim vă dau acces la transportatori din toată lumea, care acoperă porturile majore.</p>
          <dl className="terms">
            <div><dt>FCL</dt><dd>Încărcare completă: containerul întreg este pentru marfa dvs.</dd></div>
            <div><dt>LCL</dt><dd>Încărcare mai mică decât un container, pentru cantități reduse.</dd></div>
          </dl>
          <p>Ne ocupăm și de gestionarea încărcăturii, de încărcare și de transferul de proiecte. Oferim navlosire parțială sau completă.</p>
        </Service>
        <Service id="rutier" title="Transport rutier" art={<Road />}>
          <p>Folosim numai operatori de calitate. Pentru dvs. înseamnă mai multă flexibilitate și livrări definite în timp.</p>
          <p>Avem experiență în managementul și planificarea transporturilor. Urmărim drumul și reacționăm la vreme rea, la trafic intens și la preluări sau descărcări suplimentare.</p>
        </Service>
        <Service id="aerian" title="Transport aerian" art={<Air />}>
          <p>În transportul aerian, capacitatea și cererea se pot schimba cât ai clipi, așa că este esențial să aveți un partener care să ofere stabilitate.</p>
          <p>Alegeți serviciul care se potrivește cel mai bine nevoilor dvs., de la București la Shanghai și peste tot.</p>
        </Service>
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>Cereți o cotație</h2>
          <p>Spuneți-ne ce marfă aveți, de unde pleacă și unde trebuie să ajungă.</p>
          <p className="buttons"><a className="btn" href="/cotatie">Obține o cotație</a><Call /></p>
          <Gap>rutele regulate, tipurile de marfă acceptate, formalitățile vamale și asigurarea mărfii.</Gap>
        </div>
      </section>
    </>
  )
}
