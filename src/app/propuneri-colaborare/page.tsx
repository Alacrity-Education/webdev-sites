import type { Metadata } from 'next'

import { page } from '@content/company'
import { CallButton, Gap, Mail, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Propuneri colaborare',
  description: 'Spațiu de reclamă pe mașinile Liber Trans Com din județul Giurgiu și propuneri de parteneriat.',
}

export default function Partners() {
  return (
    <>
      <PageHead title="Propuneri colaborare" lead="Vă putem oferi spațiu de reclamă pe mașinile noastre." />
      <div className="wrap section two">
        <section>
          <h2>Reclamă pe mașini</h2>
          <p>Dorim parteneriat și colaborare. Oferim spațiu de reclamă pe mașinile noastre, care pot fi văzute zilnic de zeci de mii de persoane din județul Giurgiu, potrivit firmei. Confirmați condițiile la telefon.</p>
          <Gap>Prețurile, dimensiunile și durata reclamelor.</Gap>
        </section>
        <section>
          <h2>Trimiteți o propunere</h2>
          <p>Formularul se completează pe libertrans.ro. Cere denumirea firmei, adresa de e-⁠mail, telefonul, orașul și în ce constă colaborarea.</p>
          <p className="buttons"><a className="btn" href={page('parteneri')}>Formularul de pe libertrans.ro</a><CallButton line /></p>
          <p>Sau scrieți la <Mail />.</p>
        </section>
      </div>
    </>
  )
}
