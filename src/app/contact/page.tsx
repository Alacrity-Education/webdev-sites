import type { Metadata } from 'next'

import { Gap, Mail, PageHead, Source, Tel } from '@/components/Bits'
import { FACEBOOK, official, PHONE, PHONE_2, PHONE_CLIENTS } from '@content/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Telefoanele Copil Trans: ${PHONE}, ${PHONE_2} și ${PHONE_CLIENTS} pentru relații cu clienții. E-mail: copiltrans@gmail.com.`,
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" lead="Pentru orar, bilete și transport la cerere, sunați-ne." />
      <div className="wrap section">
        <dl className="contacts">
          <div><dt>Administrator<span>Copil Ioan</span></dt><dd><Tel n={PHONE} /></dd></div>
          <div><dt>Relații cu clienții<span>Copil Lăcrimioara</span></dt><dd><Tel n={PHONE_CLIENTS} /></dd></div>
          <div><dt>Al doilea telefon al firmei</dt><dd><Tel n={PHONE_2} /></dd></div>
          <div><dt>E-mail</dt><dd><Mail /></dd></div>
          <div><dt>Facebook</dt><dd><a href={FACEBOOK}>Pagina Copil Trans</a></dd></div>
        </dl>
        <Source page={official.contact} />
        <Gap>adresa sediului, programul în care se răspunde la telefon, datele de înregistrare ale firmei, numărul licenței de transport.</Gap>
      </div>
    </>
  )
}
