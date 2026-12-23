import type { ReactNode } from 'react'

import { ADMIN, depts, TRANSPORT_LAND, TRANSPORT_MOBILE } from '@content/company'
import { photos, type Photo } from '@content/photos'
import { CallButton, Picture, Tel } from '@/components/Bits'
import { OrderDetails } from '@/components/Order'

const rows: { title: string; href: string; photo: Photo; text: string; links?: [string, string][]; call: ReactNode }[] = [
  {
    title: 'Transport', href: '/transport', photo: photos.truck,
    text: 'Transport intern și internațional de marfă, cu camioane de 13,60 m lungime utilă: în România, în țările Uniunii Europene, Norvegia, Ucraina și Republica Moldova.',
    call: <><Tel n={TRANSPORT_LAND} /><Tel n={TRANSPORT_MOBILE} /></>,
  },
  {
    title: 'Service', href: '/service', photo: photos.mechanic,
    text: 'Reparații în două hale: una pentru mașini până la 3,5 t, alta pentru cele de peste 3,5 t. Tot aici sunt vopsitoria și stația ITP.',
    links: [['Vopsitorie', '/service#vopsitorie'], ['Mecanică', '/service#mecanica'], ['ITP', '/service#itp']],
    call: <><span>Piese și service <Tel n={depts.service.phones[0].n} /></span><span>Vopsitorie și ITP <Tel n={ADMIN} /></span></>,
  },
  {
    title: 'Distribuție combustibil', href: '/distributie-combustibil', photo: photos.fuel,
    text: 'Livrăm carburanți auto en-gros, cu cisternele noastre.',
    call: <span>Administrație <Tel n={ADMIN} /></span>,
  },
  {
    title: 'Construcții', href: '/constructii', photo: photos.dozer,
    text: 'Case la roșu sau la cheie, hale și spații industriale, drumuri și poduri, materiale și închirieri de utilaje.',
    links: [['Civile', '/constructii#civile'], ['Industriale', '/constructii#industriale'], ['Drumuri și poduri', '/constructii#drumuri-poduri'], ['Materiale', '/constructii#materiale'], ['Utilaje', '/constructii#utilaje']],
    call: <span>Administrație <Tel n={ADMIN} /></span>,
  },
]

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <h1>Transport de marfă în România și în Europa</h1>
          <p className="lead">Suntem în Frătăuții Vechi, județul Suceava. Pe lângă transport, avem service pentru mașini mici și camioane, vopsitorie și stație ITP.</p>
          <p className="buttons"><a className="btn" href="/precomanda">Cere o ofertă de transport</a> <CallButton n={TRANSPORT_MOBILE} line /></p>
        </div>
        <img className="maze" src="/brand/labirint.svg" width={720} height={520} alt="Desen: un camion roșu care și-a găsit drumul printr-un labirint" />
      </div>

      <section className="wrap section">
        <h2>Subdivizii</h2>
        <ul className="divisions">
          {rows.map((r) => (
            <li key={r.href}>
              <Picture photo={r.photo} />
              <div>
                <h3><a href={r.href}>{r.title}</a></h3>
                <p>{r.text}</p>
                {r.links && <p className="sub">{r.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</p>}
              </div>
              <p className="call">{r.call}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap section two">
          <div>
            <h2>Precomandă transport</h2>
            <p>Trimiteți datele încărcăturii și primiți un răspuns în maximum 48 de ore, cu disponibilitatea, prețul și condițiile de plată.</p>
            <p className="buttons"><a className="btn btn-white" href="/precomanda">Trimite o precomandă</a></p>
          </div>
          <OrderDetails />
        </div>
      </section>

      <section className="wrap section two">
        <h2>Din 1992, în Frătăuții Vechi</h2>
        <div className="prose">
          <p>Am început cu comerț cu amănuntul. Din 1998 facem transport de marfă, iar din 2001 avem propriul service, unde ne reparăm și camioanele noastre.</p>
          <p>Lucrăm după câteva valori simple: respect față de angajați și clienți, seriozitate, eficiență și profesionalism.</p>
          <p><a href="/companie">Despre companie</a></p>
        </div>
      </section>
    </>
  )
}
