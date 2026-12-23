import type { Metadata } from 'next'

import { ADDRESS, MAP, MOBILE, OFFICE } from '@content/company'
import { photos } from '@content/photos'
import { Call, Gap, PageHead, Pic, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Service auto pentru camioane și stație ITP',
  description: 'Service pentru camioane la Timișoara, pe Calea Șagului: mecanică, electrică, tinichigerie, vopsitorie, geometrie Josam, spălătorie, AdBlue, ITP și parcare.',
}

const posts: [string, string][] = [
  ['12', 'posturi de mecanică generală'],
  ['3', 'posturi pentru partea electrică'],
  ['2', 'posturi de tinichigerie'],
]

export default function Page() {
  return (
    <>
      <PageHead title="Service auto pentru camioane" lead="Din 2015 reparăm și întreținem camioane la Timișoara, pe Calea Șagului, pe fosta platformă Cefin Iveco." />
      <div className="wrap section detail">
        <div className="prose">
          <section className="block">
            <h2>Reparații și întreținere</h2>
            <ul className="counts">{posts.map(([n, t]) => <li key={t}><strong>{n}</strong> {t}</li>)}</ul>
            <ul>
              <li>revizii periodice și reparații de motoare</li>
              <li>verificarea și alinierea geometriei, pe stand Josam</li>
              <li>îndreptarea șasiurilor și a cabinelor, pe stand Josam</li>
              <li>vopsire în cuptor de mari dimensiuni</li>
              <li>reparații de prelate și tapițerii</li>
              <li>atelier de strungărie</li>
              <li>spălătorie acoperită pentru camioane</li>
              <li>AdBlue, la pompă sau la bidon</li>
            </ul>
            <p>În sala de așteptare vedeți pe camere camionul, pe toată durata reparației.</p>
          </section>
          <section className="block" id="itp">
            <h2>Stație ITP</h2>
            <p>Facem inspecția tehnică pentru toate tipurile de mașini, inclusiv autobuze și autoutilitare. Facem și verificări de tahograf.</p>
            <p>Programul publicat în noiembrie 2018 este de luni până sâmbătă, până la ora 20:00. <strong>Sunați înainte de a veni</strong>, la <Tel n={OFFICE} />.</p>
            <h3>Ce aduceți, în original</h3>
            <ul>
              <li>cartea de identitate a șoferului</li>
              <li>cartea de identitate a mașinii sau a remorcii</li>
              <li>verificarea tahografului, valabilă, dacă mașina are tahograf</li>
            </ul>
            <p>Mașina trebuie să fie spălată înainte de verificare.</p>
          </section>
          <section className="block" id="parcare">
            <h2>Parcare pentru camioane</h2>
            <p>Avem aproximativ 2 hectare de platformă betonată, cu acces ușor și pază permanentă. Parcarea este cu plată.</p>
          </section>
          <Gap>un telefon direct la service, programul actual al service-ului și al stației ITP, tarifele de parcare și mărcile pentru care firma este reprezentanță.</Gap>
        </div>
        <aside>
          <Pic photo={photos.mechanic} eager />
          <Pic photo={photos.wash} />
          <div className="ask">
            <h2>Sunați înainte de a veni</h2>
            <p>{ADDRESS.map((l) => <span className="row" key={l}>{l}</span>)}</p>
            <p><a href={MAP}>Caută pe Google Maps</a></p>
            <p className="buttons"><Call n={OFFICE} /><Call n={MOBILE} line /></p>
          </div>
        </aside>
      </div>
    </>
  )
}
