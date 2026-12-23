import type { Metadata } from 'next'

import { ADDRESS, EXCHANGE, FAX, FORM, LEGAL, MAP, MOBILE } from '@content/company'
import { Ext, Gap, Mail, nb, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Cargosfera, Timișoara: mobil 0745 366 834, e-mail office@cargosfera.ro, sediul social în str. Transilvania nr. 9.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Pentru o ofertă de transport, sunați sau scrieți un e⁠-⁠mail." />
      <div className="wrap section contact">
        <dl className="facts">
          <div className="big"><dt>Mobil</dt><dd><Tel n={MOBILE} /></dd></div>
          <div className="big"><dt>E⁠-⁠mail</dt><dd><Mail /></dd></div>
          <div><dt>Fax</dt><dd>{nb(FAX)}</dd></div>
          <div>
            <dt>Sediu social</dt>
            <dd>{LEGAL}<br />{ADDRESS[0]}<br />{ADDRESS[1]}<br /><a href={MAP}>Căutați adresa pe Google Maps<Ext /></a></dd>
          </div>
          <div><dt>Bursa transporturilor</dt><dd>{EXCHANGE}</dd></div>
          <div><dt>Formular</dt><dd><a href={FORM}>Scrieți din formularul de pe cargosfera.ro<Ext /></a></dd></div>
        </dl>
        <Gap>programul de lucru, adresa depozitului de tranzit, CUI și numărul din registrul comerțului.</Gap>
      </div>
    </>
  )
}
