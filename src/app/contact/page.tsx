import type { Metadata } from 'next'

import { FACEBOOK, HIRE, LANDLINE, MAP, MOBILE } from '@content/company'
import { Gap, Mail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Contact și dispecerat Bârlad', description: 'Telefoanele dispeceratului Romdantrans din Bârlad, e-mail, Facebook și locul autogării, lângă Gara CFR.' }

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Autogara Romdantrans se află în Bârlad, lângă Gara CFR." />
      <div className="wrap section two">
        <section id="dispecerat">
          <h2>Dispecerat Bârlad</h2>
          <p>Relații și rezervări:</p>
          <p><Tel n={MOBILE} className="big" /><br /><Tel n={LANDLINE} className="big" /></p>
          <p>Închirieri: <Tel n={MOBILE} />, <Tel n={HIRE} /></p>
        </section>
        <section>
          <h2>Date de contact</h2>
          <dl className="facts">
            <div><dt>Companie</dt><dd>SC ROMDANTRANS SRL</dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Fax</dt><dd className="nowrap">{LANDLINE}</dd></div>
            <div><dt>Facebook</dt><dd><a href={FACEBOOK}>Autogara Romdantrans</a></dd></div>
            <div><dt>Hartă</dt><dd><a href={MAP}>Punctul autogării pe Google Maps</a></dd></div>
          </dl>
        </section>
      </div>
      <div className="wrap section-tail">
        <Gap>Strada și numărul autogării, programul autogării și al dispeceratului nu sunt publicate pe site-ul oficial.</Gap>
      </div>
    </>
  )
}
