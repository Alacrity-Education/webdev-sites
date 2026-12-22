import type { Metadata } from 'next'

import { MAIL, official } from '@content/company'
import { Booking, Mail, PageHead, Source, TimesGap } from '@/components/Bits'

export const metadata: Metadata = { title: 'Rezervări și reduceri', description: 'Cum rezervați un loc la cursele Obadă Trans: telefon, e-mail sau portalul companiei. Reduceri pentru copii, elevi, studenți și pensionari.' }

export default function Page() {
  return (
    <>
      <PageHead title="Rezervări și reduceri" lead="Telefonic, prin e-mail sau în portalul de rezervări al companiei." />
      <div className="wrap section two">
        <section>
          <h2>Rezervări</h2>
          <Booking />
        </section>
        <section>
          <h2>Schimbarea călătoriei</h2>
          <ul>
            <li>O rezervare se poate schimba cu cel puțin 48 de ore înainte de plecare.</li>
            <li>Biletele cumpărate online nu se restituie. Plecarea se poate reprograma cu cel puțin 48 de ore înainte, prin e-mail la <Mail to={MAIL.booking} />.</li>
            <li>La biletele cu preț promoțional și dată fixă, rezervarea nu se poate modifica.</li>
            <li>Un bilet se returnează doar la agenția care l-a emis.</li>
          </ul>
          <p><a href="/termeni">Termeni și condiții</a></p>
          <Source url={official.terms} />
        </section>
      </div>
      <section className="band" id="reduceri">
        <div className="wrap section prose">
          <h2>Reduceri</h2>
          <dl className="facts wide">
            <div><dt>50%</dt><dd>copii până la 10 ani</dd></div>
            <div><dt>50%</dt><dd>pensionari, pe baza cuponului, arătat la îmbarcare împreună cu cartea de identitate</dd></div>
            <div><dt>10%</dt><dd>elevi și studenți, pe baza carnetului vizat pe anul în curs</dd></div>
          </dl>
          <p>Pagina oficială nu are dată. Confirmați reducerea când sunați pentru rezervare.</p>
          <Source url={official.contact} />
          <TimesGap />
        </div>
      </section>
    </>
  )
}
