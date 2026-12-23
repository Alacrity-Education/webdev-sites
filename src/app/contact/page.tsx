import type { Metadata } from 'next'

import { COMPANY, MAP, STREET, TOWN } from '@content/company'
import { Call, Hours, Mail, Offer, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Doral Steel SRL, Str. Garoafei nr. 7, Bistrița. Telefon +40 799 865 737, e-mail office@doralsteel.ro.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap section-tail">
        <dl className="facts">
          <div><dt>Telefon</dt><dd className="big"><Tel /></dd></div>
          <div><dt>E-mail</dt><dd className="big"><Mail /></dd></div>
          <div><dt>Program</dt><dd><Hours /></dd></div>
          <div><dt>Sediu</dt><dd>{COMPANY}<br />{STREET}<br />{TOWN}<br /><a href={MAP}>Căutați strada pe Google Maps</a></dd></div>
        </dl>
        <p className="after">Sunați înainte de a veni la sediu.</p>
        <p className="buttons"><Offer /><Call /></p>
      </div>
    </>
  )
}
