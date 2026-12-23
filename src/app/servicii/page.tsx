import type { Metadata } from 'next'

import { shop, transport, wholesale } from '@content/company'
import { Head, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii oferite',
  description: 'Transport rutier de marfă intern și internațional, piese de schimb auto en-gross și en-detail, la Inter-Expres în Câmpulung Muscel.',
}

const rows = [
  { d: transport, title: 'Transport intern și internațional rutier de marfă', href: '/transport', text: 'Camion complet sau grupaj de mărfuri, la import și la export.', more: 'Detalii despre transport' },
  { d: wholesale, title: 'Vânzare en-gross de piese de schimb auto', href: '/piese-auto#en-gross', text: 'În principal piese pentru ARO, Raba, Saviem, piese de tractor și altele.', more: 'Detalii despre en-gross' },
  { d: shop, title: 'Vânzare en-detail de piese de schimb auto', href: '/piese-auto#magazin', text: 'Piese pentru autoturisme de fabricație internă și internațională.', more: 'Detalii despre magazin' },
]

export default function Services() {
  return (
    <>
      <Head title="Servicii oferite" lead={<>Transportăm marfă în țară și în străinătate și vindem piese auto, <span className="nowrap">en-gross</span> și <span className="nowrap">en-detail</span>.</>} />
      <div className="wrap section rows">
        {rows.map(({ d, title, href, text, more }) => (
          <section key={d.id} className="row">
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
              <p><a href={href}>{more}</a></p>
            </div>
            <p className="row-call"><Tel n={d.phone} />{d.street && <span>{d.street}</span>}</p>
          </section>
        ))}
      </div>
    </>
  )
}
