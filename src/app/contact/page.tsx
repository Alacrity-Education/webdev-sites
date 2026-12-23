import type { Metadata } from 'next'

import { DISPATCH, LEGAL, MAP, OFFICIAL, SEAT, WORK } from '@content/company'
import { Ask, Gap, Head, Mail, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Trans Expres Prompt: telefon 0724 269 447, e-mail, punctul de lucru din Popești-Leordeni și sediul social din București.',
}

export default function Contact() {
  return (
    <>
      <Head title="Contact" lead="Pentru un transport sau o ofertă, sunați sau scrieți-ne.">
        <Ask />
      </Head>
      <section className="wrap section split">
        <h2>Date de contact</h2>
        <div className="prose">
          <dl className="values">
            <div><dt>Mobil</dt><dd><Tel /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /><br /><Mail to={DISPATCH} /></dd></div>
            <div>
              <dt>Punct de lucru</dt>
              <dd>{WORK[0]}<br />{WORK[1]}<br /><a href={MAP}>Caută adresa pe Google Maps</a></dd>
            </div>
            <div><dt>Sediu social</dt><dd>{LEGAL}<br />{SEAT[0]}<br />{SEAT[1]}</dd></div>
          </dl>
          <p>
            Sunați înainte de a veni la punctul de lucru. Pagina oficială de contact dă două locuri: titlul scrie
            Bulevardul Theodor Pallady nr. 44 D, iar harta arată tot acel bulevard. Aici este adresa din textul paginii și din
            subsolul site-ului oficial.
          </p>
          <Gap>Programul de lucru al biroului și al dispeceratului și codul fiscal nu sunt publicate pe site-ul oficial.</Gap>
          <Source page="contact.html">
            Sectorul sediului social apare în <a href={`${OFFICIAL}termeni.html`}>informarea privind datele personale</a>.
          </Source>
        </div>
      </section>
    </>
  )
}
