import type { Metadata } from 'next'

import { services } from '@content/company'
import { Head, Offer, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii și utilaje',
  description: 'Transport de mărfuri generale și agabaritice, livrări de agregate, excavații, macarale, intervenții la conducte. Apazol Trans, Ploiești.',
}

export default function Services() {
  return (
    <>
      <Head title="Servicii și utilaje" lead={<>Capacitățile și utilajele disponibile se pot schimba. Confirmați-le la telefon: <Tel />.</>}>
        <nav aria-label="Serviciile din pagină">
          <ul className="jump">
            {services.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}          </ul>
        </nav>
      </Head>
      <div className="wrap">
        {services.map((s) => (
          <section className="service" id={s.id} key={s.id}>
            <div>
              <h2>{s.name}</h2>
              <Picture p={s.photo} />
            </div>
            <div>
              {s.note && <p className="service-note">{s.note}</p>}
              {s.groups.map((g) => (
                <div className="spec" key={g.title}>
                  <h3>{g.title}</h3>
                  <ul>
                    {g.items.map((i) => <li key={i.what}><b>{i.what}</b>{i.how && <span>{i.how}</span>}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}        <p className="rent">Pentru închirieri de utilaje, întrebați la <Tel />.</p>
      </div>
      <Offer />
    </>
  )
}
