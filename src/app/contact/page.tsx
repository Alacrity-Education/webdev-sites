import type { Metadata } from 'next'

import { Gap, Mail, PageHead } from '@/components/Bits'
import { Offices } from '@/components/Offices'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Kargo Express, Brad: 0745 572 945 și 0254 611 737, office@kargoexpress.ro. Centrul operativ Timișoara: 0755 749 822.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap section"><Offices /></div>
      <div className="band">
        <section className="wrap section" id="oferta">
          <h2>Cereți o ofertă</h2>
          <p className="intro">Sunați sau scrieți la <Mail subject="Cerere de ofertă" />. Ca să primiți un răspuns mai repede, spuneți:</p>
          <dl className="facts wide">
            <div><dt>Pentru colete și marfă</dt><dd>ce transportați, greutatea și volumul, de unde, unde și când</dd></div>
            <div><dt>Pentru persoane</dt><dd>câte persoane sunt, traseul și datele de plecare și de întoarcere</dd></div>
            <div><dt>Pentru rent a car</dt><dd>modelul dorit, perioada și locul unde primiți mașina</dd></div>
          </dl>
        </section>
      </div>
      <div className="wrap section"><Gap>Programul de lucru; adresa și telefonul centrului operativ Cluj.</Gap></div>
    </>
  )
}
