import type { Metadata } from 'next'

import { FAX, LANDLINE, NAME, OFFICE, OFFICE_FAX, OFFICE_MAP, OFFICE_PHONES, OFFICIAL_FORM, PHONE, REG_NO, REGISTERED, TAX_ID } from '@content/company'
import { LOUNGE, TRADE_CENTER } from '@content/photos'
import { Ask, Gap, Mail, nb, PageHead, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Ferest Oradea, Str. Nufărului nr. 28, Trade Center Oradea. Telefon 0744 549 319 și 0259 439 409, office@ferest.ro.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" lead={<>Pentru o ofertă, sunați la <Tel n={PHONE} /> sau scrieți la <Mail />.</>} />
      <div className="wrap section split top">
        <div className="stack">
          <h2>Cereți o ofertă</h2>
          <Ask />
          <p>Puteți folosi și <a href={OFFICIAL_FORM}>formularul de contact de pe ferest.ro <span aria-hidden="true">↗</span></a></p>
          <h2>Telefoane și adrese</h2>
          <dl className="facts">
            <div><dt>Telefon</dt><dd><Tel n={PHONE} /><br /><Tel n={LANDLINE} /></dd></div>
            <div><dt>Fax</dt><dd>{nb(FAX)}</dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Sediu operativ</dt><dd>{nb(OFFICE.street)}, {OFFICE.place}<br />Telefon: {OFFICE_PHONES.map((n, i) => <span key={n}>{i > 0 && ', '}<Tel n={n} /></span>)}<br />Fax: {nb(OFFICE_FAX)}<br /><a href={OFFICE_MAP}>Trade Center pe hartă <span aria-hidden="true">↗</span></a></dd></div>
            <div><dt>Sediu social</dt><dd>{REGISTERED}</dd></div>
          </dl>
          <Gap>Programul de lucru al biroului. Sunați înainte de a veni.</Gap>
          <h2>Date de identificare</h2>
          <dl className="facts">
            <div><dt>Firma</dt><dd>{NAME}</dd></div>
            <div><dt>Cod fiscal</dt><dd>{TAX_ID}</dd></div>
            <div><dt>Nr. înreg.</dt><dd>{REG_NO}</dd></div>
          </dl>
        </div>
        <figure className="stack">
          <Picture p={TRADE_CENTER} eager className="building" />
          <Picture p={LOUNGE} className="lounge" />
          <figcaption>Trade Center Oradea, {nb(OFFICE.street)}</figcaption>
        </figure>
      </div>
    </>
  )
}
