import type { Metadata } from 'next'

import { HIRE, MOBILE } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Gap, Mail, PageHead, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Închirieri autocare și microbuze', description: 'Închirieri de autocare și microbuze Romdantrans, de la 8 la 53 de locuri, pentru excursii interne și internaționale și evenimente private.' }

const seats = [[53, '/flota#autocar-53'], [50, '/flota#autocar-50'], [29, '/flota#autocar-29'], [27, ''], [23, '/flota#flota-23'], [19, '/flota#microbuz-19'], [17, ''], [8, '/flota#vip-8']] as const

export default function Page() {
  return (
    <>
      <PageHead title="Închirieri autocare" lead="Mașini de la 8 la 53 de locuri, pentru excursii interne și internaționale și pentru evenimente private." />
      <div className="wrap section hire">
        <Picture photo={photos.p21} sizes="100vw" />
        <div>
          <h2>Cere o ofertă</h2>
          <p>Sunați la dispecerat sau scrieți un e-mail:</p>
          <p><Tel n={MOBILE} className="big" /><br /><Tel n={HIRE} className="big" /><br /><Mail /></p>
          <p className="small">Primul număr apare pe afișul de închirieri din august 2025, al doilea pe paginile de închirieri și flotă ale site-ului oficial.</p>
        </div>
      </div>
      <section className="band" id="masini">
        <div className="wrap section">
          <h2>Mașini și dotări</h2>
          <p className="intro">Fiecare mașină are microfon, Wi-Fi gratuit, frigider, aer condiționat și încălzire auxiliară.</p>
          <ul className="seats">
            {seats.map(([n, to]) => (
              <li key={n}><strong>{n}</strong> {n > 19 ? 'de locuri' : 'locuri'}{to && <a href={to}>Fotografii<span className="sr">: {n} locuri</span></a>}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap section prose" id="grupuri">
        <h2>Grupuri organizate</h2>
        <p>Grupurile organizate de elevi, studenți și pensionari primesc o reducere a tarifelor de transport.</p>
        <p>Grupurile care călătoresc în scop turistic sau de divertisment pot alege traseul și numărul de opriri.</p>
        <Gap>Tarifele de închiriere și valoarea reducerii nu sunt publicate pe site-ul oficial.</Gap>
        <p className="buttons"><CallButton /></p>
      </section>
    </>
  )
}
