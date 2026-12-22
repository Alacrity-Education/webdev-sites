import React from 'react'
import { Head, Missing, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Intervenții gaze non-stop, 021 337 32 37 | Infra Plan',
  'Serviciul de intervenții gaze Infra Plan, publicat ca disponibil 24h/7z: remedierea defecțiunilor și verificări. Telefon 021 337 32 37.',
)

export default function CallOuts() {
  return (
    <>
      <Head title="Intervenții non-stop">
        <p>Serviciul de intervenții gaze este publicat ca disponibil 24h/7z. Sunați la:</p>
        <Tel className="big" />
        <p>Informația este de pe o pagină nedatată a firmei. Confirmați programul la telefon.</p>
      </Head>
      <div className="wrap block two">
        <div>
          <h2>Pentru ce sunați</h2>
          <p>Pentru remedierea defecțiunilor și pentru verificări. Firma descrie serviciul ca fiind „menit să asigure siguranța și confortul beneficiarilor săi”.</p>
          <p>
            Pe pagina de contact, firma mai are publicat numărul <Tel to={company.phone2} />.
          </p>
          <Missing>zona în care se fac intervenții, timpul de răspuns și tariful.</Missing>
        </div>
        <div>
          <h2>Lucrări</h2>
          <p>„Asigurăm termene minime în finalizarea lucrărilor”, scrie firma pe pagina de intervenții, unde enumeră:</p>
          <ul className="list">
            <li>proiectare și execuție de instalații de utilizare gaze</li>
            <li>instalații cu centrale și cazane termice până în 300 kW</li>
            <li>instalații sanitare: apă, canalizare, hidranți, pompe, hidrofoare, grupuri de pompare</li>
            <li>montare și vânzare de echipamente termice</li>
            <li>proiectare, montare și vânzare de instalații de climatizare</li>
            <li>distribuție de detectoare de gaze și electrovane de la 1/2&quot; la 8&quot;</li>
          </ul>
          <p>
            <a href="/servicii">Toate serviciile</a>
          </p>
        </div>
      </div>
    </>
  )
}
