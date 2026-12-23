import type { Metadata } from 'next'

import { NAME, STREET } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Order, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Darom Eurosat: telefon 0248 274 992, mobil 0744 523 975, e-mail office@daromeurosat.ro.',
}

export default function Contact() {
  return (
    <>
      <Head title="Contact" lead="Pentru o comandă sau o întrebare, sunați-⁠ne ori scrieți-⁠ne un e-⁠mail." />
      <Order />
      <section className="section wrap beside">
        <Picture photo={photos.building} />
        <div>
          <h2>Adresa</h2>
          <address>{NAME}<br />{STREET}</address>
          <p>Sunați înainte să veniți.</p>
          <Gap>localitatea și codul poștal, codul fiscal (CUI), numărul de la Registrul Comerțului.</Gap>
        </div>
      </section>
    </>
  )
}
