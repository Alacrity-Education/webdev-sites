import type { Metadata } from 'next'

import { ADDRESS, CONTACT_FORM, CUI, FACEBOOK, FAX, LEGAL, MAP, MOBILE, OFFICE, PRIVACY, REG } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Mail, nb, OfferBand, PageHead, Pic, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Paul Trans, Calea Șagului, DN 59, km 8+700 m, Parc Industrial Monlandys, Timișoara. Mobil 0766 060 384, birou 0256 486 077, contact@paul-trans.ro.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap section two">
        <div className="prose">
          <h2>Telefon și e-mail</h2>
          <dl className="facts big">
            <div><dt>Mobil, 24/24 h</dt><dd><Tel n={MOBILE} /></dd></div>
            <div><dt>Birou</dt><dd><Tel n={OFFICE} /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Fax</dt><dd>{nb(FAX)}</dd></div>
          </dl>
          <p><a href={CONTACT_FORM}>Formularul de contact, pe paul-trans.ro ↗</a></p>
          <Gap>programul de lucru al biroului.</Gap>
          <h2>Date de facturare</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>{LEGAL}</dd></div>
            <div><dt>CUI / TVA</dt><dd>{CUI}</dd></div>
            <div><dt>Registrul comerțului</dt><dd>{REG}</dd></div>
          </dl>
        </div>
        <div className="prose">
          <h2>Adresă</h2>
          <p>{ADDRESS.map((l) => <span className="row" key={l}>{l}</span>)}</p>
          <p>Pe DN 59, pe partea dreaptă după Metro. <a href={MAP}>Caută pe Google Maps</a></p>
          <Pic photo={photos.office} eager />
          <p><a href={FACEBOOK}>Paul Trans pe Facebook ↗</a><br /><a href={PRIVACY}>Protecția datelor (GDPR), pe paul-trans.ro ↗</a></p>
        </div>
      </div>
      <OfferBand />
    </>
  )
}
