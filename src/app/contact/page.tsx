import type { Metadata } from 'next'

import { LANDLINE, LEGAL, offerHref, PHONE } from '@content/company'
import { Gap, Mail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tyrael Spedition SRL: mobil 0748 170 707, fix 0250 711 967, office@tyrael-spedition.ro.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" lead="Pentru orice informație despre transport, sunați sau scrieți-ne." />
      <div className="wrap contact">
        <section className="stack">
          <h2>Telefon și e-mail</h2>
          <p className="big"><Tel n={PHONE} /></p>
          <p>Telefon fix: <Tel n={LANDLINE} /><br />E-mail: <Mail /></p>
          <p className="buttons"><a className="btn" href={offerHref()}>Cereți o ofertă pe e-mail</a></p>
        </section>
        <section className="stack">
          <h2>Datele firmei</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>{LEGAL.name}</dd></div>
            <div><dt>Cod fiscal</dt><dd>{LEGAL.vat}</dd></div>
            <div><dt>Reg. com.</dt><dd>{LEGAL.register}</dd></div>
            <div><dt>Adresa</dt><dd><Gap>strada, numărul și localitatea.</Gap></dd></div>
            <div><dt>Program</dt><dd><Gap>zilele și orele de lucru.</Gap> <span className="note">Anunț din 1 aprilie 2015: birourile noastre sunt deschise și în weekend. Sunați înainte să veniți.</span></dd></div>
          </dl>
        </section>
      </div>
    </>
  )
}
