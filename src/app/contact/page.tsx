import type { Metadata } from 'next'

import { ADDRESS, EMAIL_ROUTES, MAP, PHONE, PHONE_ROUTES } from '@content/company'
import { Gap, Mail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Contact', description: 'Telefon, fax, e-mail și adresa Exclusiv LV în Satu Mare, str. Horia nr. 1/3, pentru rezervări, comenzi și informații despre curse.' }

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Rezervări, comenzi și informații despre curse, la telefon sau prin e‑mail." />
      <div className="wrap section two">
        <section>
          <h2>Rezervări și comenzi</h2>
          <p><Tel n={PHONE} className="big" /></p>
          <p><Mail /></p>
        </section>
        <section>
          <h2>Informații despre curse</h2>
          <p><Tel n={PHONE_ROUTES} className="big" /></p>
          <p><Mail to={EMAIL_ROUTES} /></p>
          <p className="small">Numărul și adresa de e-mail de pe paginile rutelor. Pentru toate rutele, în afară de Gherța Mică, este dat și <Tel n={PHONE} />.</p>
        </section>
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>Date de contact</h2>
          <dl className="facts">
            <div><dt>Companie</dt><dd>SC EXCLUSIV LV SRL</dd></div>
            <div><dt>Adresă</dt><dd>{ADDRESS.replace('nr. ', 'nr. ')}</dd></div>
            <div><dt>Fax</dt><dd className="nowrap">{PHONE}</dd></div>
            <div><dt>Hartă</dt><dd><a href={MAP}>Caută strada Horia pe Google Maps</a></dd></div>
          </dl>
          <p className="small">Adresa este cea de pe pagina de contact oficială. Comunicatul de presă din 22 decembrie 2020 scrie str. Horia nr. 1.</p>
          <Gap>Programul de lucru al biroului nu este publicat pe site-ul oficial.</Gap>
        </div>
      </section>
    </>
  )
}
