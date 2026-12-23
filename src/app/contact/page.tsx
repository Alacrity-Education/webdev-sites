import type { Metadata } from 'next'

import { NAME } from '@content/company'
import { Address, Gap, Mail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'TRANSDADU SRL, Bd. 21 Decembrie 1989, nr. 137, ap. 115, Cluj-Napoca. Telefon / fax: 0264 598 879. E-mail: office@transdadu.ro.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" lead="Sunați sau scrieți-ne." />
      <section className="wrap part">
        <h2>Telefon și e-mail</h2>
        <div>
          <p>Telefon / fax<br /><span className="big"><Tel /></span></p>
          <p>E-mail<br /><span className="big"><Mail /></span></p>
          <p><a href="/detalii#oferta">Cum cereți o ofertă</a></p>
        </div>
      </section>
      <section className="wrap part">
        <h2>Sediul social</h2>
        <div>
          <p><strong>{NAME}</strong></p>
          <Address />
          <p>Vă rugăm să sunați înainte de a veni.</p>
        </div>
      </section>
      <section className="wrap part">
        <h2>Program și date firmă</h2>
        <div><Gap items={['programul de lucru', 'codul fiscal și numărul de la Registrul Comerțului']} /></div>
      </section>
    </>
  )
}
