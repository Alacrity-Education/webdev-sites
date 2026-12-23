import type { Metadata } from 'next'

import { page, READ } from '@content/company'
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
          <p>Dorim parteneriat și colaborare. Oferim spațiu de reclamă pe mașinile noastre, „ce pot fi văzute zilnic de zeci de mii de persoane din județul Giurgiu”.</p>
          <p className="small">Cifra este a firmei, de pe <a href={page('parteneri')}>pagina oficială „Propuneri Colaborare”</a>, fără dată.</p>
          <Gap>Prețurile, dimensiunile și durata reclamelor nu erau pe site-ul oficial la {READ}.</Gap>
        </section>
        <section>
          <h2>Trimiteți o propunere</h2>
          <p>Formularul se completează pe site-ul oficial. Cere denumirea firmei, adresa de e-⁠mail, telefonul, orașul și în ce constă colaborarea.</p>
          <p className="buttons"><a className="btn" href={page('parteneri')}>Formularul de pe libertrans.ro</a><CallButton line /></p>
          <p>Sau scrieți la <Mail />.</p>
        </section>
      </div>
    </>
  )
}
