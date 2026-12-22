import type { Metadata } from 'next'

import { MAIL, PHONE, official } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Mail, PageHead, Phones, Picture, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Restaurant, club și pensiune Mioritza', description: 'Restaurantul, Clubul-Cinema și Pensiunea Mioritza din Horezu: adrese, program publicat, locuri, camere și contact.' }

export default function Page() {
  return (
    <>
      <PageHead title="Restaurant Mioritza" lead="Restaurant, sală de evenimente și pensiune în centrul orașului Horezu, pe drumul Râmnicu Vâlcea – Târgu Jiu." />
      <section className="wrap section">
        <div className="two">
          <div>
            <h2>Restaurantul</h2>
            <p>Mâncare cu specific românesc, din mai 2010. Sala are 60–70 de locuri, iar terasa 80–90.</p>
            <p>În fiecare zi se servește un meniu al zilei: ciorbă, felul al doilea și desert. Prețul publicat este de 10 lei, pe o pagină nedatată; întrebați cât costă acum. Restaurantul primește și evenimente restrânse.</p>
            <p className="buttons"><CallButton /></p>
          </div>
          <dl className="facts">
            <div><dt>Program</dt><dd>zilnic 07:30–23:00 (pagină nedatată; sunați înainte)</dd></div>
            <div><dt>Adresă</dt><dd>str. Tudor Vladimirescu nr. 65, vizavi de monument</dd></div>
            <div><dt>E-mail</dt><dd><Mail to={MAIL.events} /></dd></div>
            <div><dt>Parcare</dt><dd>6–8 locuri lângă restaurant și club, 16 locuri la 50 de metri, în fața Liceului Constantin Brâncoveanu</dd></div>
          </dl>
        </div>
        <div className="shots">
          <Picture photo={photos.hall} sizes="336px" />
          <Picture photo={photos.bar} sizes="320px" />
          <Picture photo={photos.tables} sizes="306px" />
        </div>
        <Source url={official.restaurant} />
      </section>
      <section className="band" id="club">
        <div className="wrap section hire">
          <div>
            <h2>Club-Cinema Mioritza</h2>
            <p>Fostul cinematograf din Horezu, renovat de Obadă Trans și deschis în aprilie 2006, la nr. 67, lângă restaurant. Capacitatea este de aproximativ 200 de persoane.</p>
            <p>Sala se folosește pentru film, spectacole, conferințe, petreceri private, concerte și nunți. Între evenimentele amintite de companie sunt „O noapte furtunoasă”, cu Teatrul Ariel din Râmnicu Vâlcea, premiera filmului „Păcală se întoarce” și Caravana Filmului Românesc, în 2010.</p>
            <p>Pentru rezervarea sălii: <Mail to={MAIL.events} /> sau <Tel n={PHONE} />.</p>
            <Source url={official.restaurant} />
          </div>
          <div className="shots"><Picture photo={photos.club} /></div>
        </div>
      </section>
      <section className="wrap section prose" id="pensiune">
        <h2>Pensiunea Mioritza</h2>
        <p>6 camere duble și twin cu baie proprie, deschise la 1 decembrie 2017, la aceeași adresă cu restaurantul, pe DN67. Oaspeții au restaurant și parcare.</p>
        <p>Pentru cazare, sunați la <Phones />.</p>
        <Source url={official.news} dated="anunț din 11 februarie 2018" />
        <div className="gap"><strong>De completat de companie.</strong> Tarifele camerelor, telefonul direct al restaurantului și al pensiunii și meniul cu prețuri actuale. Până atunci, întrebați la <Tel n={PHONE} />.</div>
      </section>
    </>
  )
}
