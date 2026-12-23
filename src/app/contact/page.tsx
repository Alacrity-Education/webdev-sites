import type { Metadata } from 'next'

import { ADDRESS } from '@content/company'
import { Gap, Hours, Mail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Amex Logistic, T12, parcela 59/38, Bragadiru, Ilfov. Telefon 0757 063 406, e-mail nicu.bacioiu@amexlogistic.ro, luni–vineri 09:00–17:00.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contactează-ne" lead="Pentru o întrebare, un transport sau depozitarea bunurilor dvs. Răspundem în cel mai scurt timp." />
      <div className="wrap section two">
        <div>
          <h2>Date de contact</h2>
          <dl className="facts">
            <div><dt>Telefon</dt><dd><Tel /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Program</dt><dd><Hours /></dd></div>
            <div><dt>Adresă</dt><dd>{ADDRESS.map((l) => <span className="line" key={l}>{l}</span>)}</dd></div>
          </dl>
          <p>Sunați înainte de a veni, ca să vă dăm indicații de drum.</p>
        </div>
        <div>
          <h2>Aveți marfă de trimis?</h2>
          <p>Vedeți ce date ne trebuie pentru o cotație. Revenim cu un răspuns în termen de 24 de ore, de luni până vineri.</p>
          <p className="buttons"><a className="btn" href="/cotatie">Obține o cotație</a></p>
          <h2 id="colegi">Vreți să lucrați cu noi?</h2>
          <p>Suntem în căutare de colegi noi. Dacă sunteți dornic să faceți parte din această industrie, sunați-ne și întrebați ce posturi sunt deschise acum.</p>
        </div>
      </div>
      <div className="wrap last"><Gap>denumirea completă a societății, codul fiscal (CUI) și numărul de la Registrul Comerțului.</Gap></div>
    </>
  )
}
