import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { CallButton, Ext, Gap, Head, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cantonamente',
  description: 'Cantonamentele Clubului Sportiv Delmadi între 2015 și 2017 și ce oferă complexul din Piatra Neamț pentru un cantonament de înot.',
}

const camps = [
  { year: '2017', place: 'Edipsos, Grecia' },
  { year: '2016', place: 'Eretria, Grecia', href: 'cantonament-2016-grecia.html' },
  { year: '2016', place: 'Antalya, Turcia', href: 'cantonament-2016-turcia.html' },
  { year: '2016', place: 'Durău, Ceahlău' },
  { year: '2015', place: 'Grecia', href: 'cantonament-2015.html' },
]

export default function Page() {
  return (
    <>
      <Head title="Cantonamente" lead="Sportivii clubului s-au pregătit în Grecia, în Turcia și la Durău." photo={photos.pool}>
        <p className="buttons"><CallButton /></p>
      </Head>
      <section className="wrap section two">
        <div>
          <h2>Cantonamentele clubului</h2>
          <ul className="events">
            {camps.map((c) => (
              <li key={c.year + c.place}>
                <p className="event-date">{c.year}</p>
                <div><h3>{c.place}</h3>{c.href && <p className="docs"><Ext to={c.href}>Fotografii</Ext></p>}</div>
              </li>
            ))}
          </ul>
          <Source page="cantonamente.html">Edipsos și Durău sunt numite pe prima pagină a site-ului oficial.</Source>
        </div>
        <div className="prose">
          <h2>Un cantonament la Piatra Neamț</h2>
          <p>Complexul are:</p>
          <ul>
            <li>bazin mare de 25 m și bazin mic</li>
            <li>trei saune, jacuzzi și masaj</li>
            <li>hotel cu 11 camere, duble și single</li>
            <li>teren de fotbal și sală de închiriat</li>
          </ul>
          <p><a href="/tarife">Tarife</a> și <a href="/spa-si-hotel#hotel">hotel</a></p>
          <Gap>Dacă primește echipe în cantonament, cu ce tarife de grup și cu câte culoare rezervate. Site-ul oficial nu publică o ofertă.</Gap>
        </div>
      </section>
    </>
  )
}
