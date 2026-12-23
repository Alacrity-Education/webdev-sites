import type { Metadata } from 'next'

import { services } from '@content/company'
import { Gap, Head, Offer, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Servicii și utilaje',
  description: 'Transport de mărfuri generale și agabaritice, livrări de agregate, excavații, macarale, intervenții la conducte și închirieri de utilaje. Apazol Trans, Ploiești.',
}

export default function Services() {
  return (
    <>
      <Head title="Servicii și utilaje" lead={<>Capacitățile și utilajele disponibile se pot schimba. Confirmați-le la telefon: <Tel />.</>}>
        <nav aria-label="Serviciile din pagină">
          <ul className="jump">
            {services.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}
            <li><a href="#inchirieri">Închirieri</a></li>
          </ul>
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
        ))}
        <section className="service" id="inchirieri">
          <h2>Închirieri</h2>
          <div>
            <div className="spec">
              <h3>Ce închiriem</h3>
              <ul>
                <li><b>Mijloace auto și utilaje</b></li>
                <li><b>Echipamente pentru construcții</b></li>
              </ul>
            </div>
            <Gap>lista utilajelor de închiriat, tarifele și zona în care lucrați.</Gap>
          </div>
        </section>
      </div>
      <Offer />
    </>
  )
}
