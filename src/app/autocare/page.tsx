import type { Metadata } from 'next'

import { OFFICE } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Gap, Head, Mail, OfficePhones, Picture, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Autocare pentru excursii și evenimente',
  description: 'Închirieri de autocare Ali Trans Com, Călărași: autocare MAN de 35, 38, 43 și 50 de locuri și microbuze de 19 locuri.',
}

const seats = [['Autocar MAN', '50+1+1'], ['Autocar MAN', '43+1+1'], ['Autocar MAN', '38+1+1'], ['Autocar MAN', '35+1+1'], ['Microbuz', '19+1']]

export default function Page() {
  return (
    <>
      <Head
        title="Autocare"
        lead="Autocare și microbuze pentru grupuri, în țară și în străinătate."
        photo={photos.coachBlue}
      >
        <p className="buttons"><CallButton n={OFFICE[0]}>Rezervări</CallButton></p>
      </Head>
      <div className="wrap section two">
        <section className="prose">
          <h2>Pentru ce le puteți închiria</h2>
          <ul>
            <li>excursii școlare</li>
            <li>deplasări la manifestări sportive</li>
            <li>transferuri de la gară și aeroport sau spre ele</li>
            <li>petreceri de firmă și nunți</li>
            <li>tururi de oraș</li>
            <li>evenimente</li>
            <li>circuite interne sau internaționale</li>
          </ul>
        </section>
        <section>
          <h2>Locuri</h2>
          <dl className="prices">
            {seats.map(([name, n]) => <div key={n}><dt>{name}</dt><dd>{n}</dd></div>)}
          </dl>
          <Source page="autocare.html">Numerele sunt scrise ca pe site-ul oficial.</Source>
        </section>
      </div>
      <div className="band">
        <div className="wrap section two">
          <section className="prose">
            <h2>Dotări</h2>
            <ul>
              <li>aer condiționat</li>
              <li>televizor cu plasmă</li>
              <li>cafetieră</li>
              <li>microfon pentru șofer și ghid</li>
              <li>radio și VCD</li>
            </ul>
          </section>
          <section className="prose">
            <h2>Rezervare și preț</h2>
            <p>Sunați la <OfficePhones /> sau scrieți la <Mail />.</p>
            <Gap>Tarifele și un telefon separat pentru autocare nu sunt publicate pe site-ul oficial. Numerele de mai sus sunt ale sediului central.</Gap>
          </section>
        </div>
      </div>
      <div className="wrap section shots">
        <Picture photo={photos.coachNight} />
        <Picture photo={photos.coachBeige} />
        <Picture photo={photos.coachOpen} />
      </div>
    </>
  )
}
