import type { Metadata } from 'next'

import { transport } from '@content/company'
import { CallButton, Gap, Head } from '@/components/Bits'
import { Truck } from '@/components/Drawings'

export const metadata: Metadata = {
  title: 'Transport intern și internațional de marfă',
  description: 'Transport rutier de marfă intern și internațional cu Inter-Expres: camion complet sau grupaj, import și export, camioane de 20 de tone, volum normal sau mega.',
}

export default function Transport() {
  return (
    <>
      <Head title="Transport intern și internațional" lead="Transport rutier de marfă, cu camion complet sau în grupaj, la import și la export.">
        <p className="buttons"><CallButton n={transport.phone}>Cereți o ofertă:</CallButton></p>
      </Head>

      <section className="wrap section">
        <h2>Camioane cu capacitate de <span className="nowrap">20 de tone</span></h2>
        <p className="intro">Mijloacele de transport se adaptează nevoilor clienților noștri. Alegeți între două volume.</p>
        <div className="two trucks">
          <figure><div className="stand"><Truck /></div><figcaption>Volum normal</figcaption></figure>
          <figure><div className="stand"><Truck mega /></div><figcaption>Volum mega</figcaption></figure>
        </div>
      </section>

      <section className="band section">
        <div className="wrap two">
          <div className="prose">
            <h2>Cum transportăm</h2>
            <dl className="defs">
              <div><dt>Camion complet</dt><dd>Un camion întreg pentru marfa dumneavoastră.</dd></div>
              <div><dt>Grupaj</dt><dd>Marfa mai multor clienți, în același camion.</dd></div>
              <div><dt>Orice tip de produs</dt><dd>Transportăm pe camioane specializate.</dd></div>
            </dl>
          </div>
          <div className="prose">
            <h2>Din anul 2000</h2>
            <p>Am înființat departamentul de transport în anul 2000, din dorința de a oferi clienților noștri soluții complete, cu calitate și profesionalism. Ne-a avantajat poziția din centrul țării.</p>
            <p>Echipa managerială și angajații bine pregătiți, împreună cu promptitudinea serviciilor, ne-au ajutat să ne formăm un portofoliu de clienți.</p>
          </div>
        </div>
      </section>

      <section className="wrap section prose">
        <h2>Pentru o ofertă</h2>
        <p>Sunați și spuneți-ne ce marfă aveți, de unde pleacă, unde ajunge și când.</p>
        <p className="buttons"><CallButton n={transport.phone}>Telefon mobil</CallButton></p>
        <Gap>țările în care transportă, adresa de e-mail pentru cereri de ofertă, programul departamentului, licențele de transport.</Gap>
      </section>
    </>
  )
}
