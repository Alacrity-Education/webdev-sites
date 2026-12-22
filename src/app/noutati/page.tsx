import type { Metadata } from 'next'

import { PHONE, READ, official } from '@content/company'
import { PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Noutăți', description: 'Anunțurile publicate de Obadă Trans: locurile de plecare din Craiova și Timișoara, Pensiunea Mioritza, cursa spre Mangalia din 2020.' }

export default function Page() {
  return (
    <>
      <PageHead title="Noutăți" lead={<>Cel mai nou anunț de pe site-ul oficial este din iunie 2020. Pentru situația de azi, sunați la <Tel n={PHONE} />.</>} />
      <div className="wrap section">
        <ul className="news">
          <li>
            <time dateTime="2020-06-18">18 iunie 2020</time>
            <div>
              <h2>Râmnicu Vâlcea – Mangalia</h2>
              <p>Anunțul are doar titlul și o legătură spre o postare de pe Facebook. Întrebați telefonic dacă această cursă mai circulă și când.</p>
            </div>
          </li>
          <li>
            <time dateTime="2018-02-11">11 februarie 2018</time>
            <div>
              <h2>Pensiunea Mioritza</h2>
              <p>6 camere duble și twin cu baie proprie, în centrul orașului Horezu, începând cu 1 decembrie 2017. <a href="/restaurant#pensiune">Despre pensiune</a></p>
            </div>
          </li>
          <li>
            <time dateTime="2016-10-25">25 octombrie 2016</time>
            <div>
              <h2>Plecări din Timișoara</h2>
              <p>De la 16 ianuarie 2016, plecările se fac din autogara Normandia, Calea Stan Vidrighin nr. 12 (fosta Calea Buziașului), vizavi de Cimitirul Buziaș.</p>
            </div>
          </li>
          <li>
            <time dateTime="2014-04-06">6 aprilie 2014</time>
            <div>
              <h2>Plecări din Craiova</h2>
              <p>De la 1 aprilie 2014, plecările se fac din autogara A.C.O.T.P. Dolj, în complexul Bacriz.</p>
            </div>
          </li>
          <li>
            <time dateTime="2013-05-02">2 mai 2013</time>
            <div>
              <h2>Autogara Horezu</h2>
              <p>Orele la care treceau prin Horezu cursele București – Târgu Jiu ale altei firme, CDI Transport. Fiind din 2013 și ale altui operator, nu le repetăm aici.</p>
            </div>
          </li>
        </ul>
        <p className="small news-note">
          Sursa: <a href={official.news}>obada-transmontana.ro/news</a>, citită la {READ}. Acolo se află și o notificare din 15 august 2013 despre datele cu caracter personal.
        </p>
      </div>
    </>
  )
}
