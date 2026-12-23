import type { Metadata } from 'next'

import { clients } from '@content/company'
import { Head, Offer, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Portofoliu de clienți',
  description: 'Firme din portofoliul Apazol Trans, grupate după serviciu: transport de mărfuri, excavații și transport de agregate.',
}

export default function Portfolio() {
  return (
    <>
      <Head title="Portofoliu de clienți" lead={<>Firme cu care am avut contracte <span className="nowrap">de-a</span> lungul anilor. Pentru referințe recente, sunați la <Tel />.</>} />
      <section className="wrap section clients">
        {clients.map((g) => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            <ul>{g.names.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        ))}
      </section>
      <Offer />
    </>
  )
}
