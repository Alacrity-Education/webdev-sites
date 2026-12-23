import type { Metadata } from 'next'

import { COUNTY, FACEBOOK, MAP, STREET, TOWN } from '@content/company'
import { Buttons, Gap, Head, Mail, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Apazol Trans SRL, Str. Oltului nr. 8, Ploiești, județul Prahova. Telefon / fax 0244 563 234, e-mail office@apazol.ro.',
}

export default function Contact() {
  return (
    <>
      <Head title="Contact" lead="Pentru o ofertă, spuneți-ne ce aveți de transportat sau de săpat, unde și când."><Buttons /></Head>
      <section className="wrap section two">
        <div>
          <h2>Apazol Trans SRL</h2>
          <p>Transport, agregate, excavații, închirieri</p>
          <dl className="facts">
            <div><dt>Telefon / fax</dt><dd><Tel /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Adresă</dt><dd>{STREET}, {TOWN}, {COUNTY}<br /><a href={MAP}>Caută adresa pe hartă</a></dd></div>
            <div><dt>Facebook</dt><dd><a href={FACEBOOK}>Pagina Apazol Trans</a></dd></div>
            <div><dt>CUI</dt><dd>RO 9179725</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>J29/191/1997</dd></div>
          </dl>
        </div>
        <div>
          <h2>Apazol Services SRL</h2>
          <p>Intervenții la conducte de apă și petroliere</p>
          <dl className="facts">
            <div><dt>Telefon / fax</dt><dd><Tel /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Adresă</dt><dd>Str. Prof. Voicu Ion nr.&nbsp;658B, sat Berceni, comuna Berceni, {COUNTY}</dd></div>
            <div><dt>CUI</dt><dd>RO 28122679</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>J29/312/2011</dd></div>
          </dl>
          <Gap>programul de lucru și telefonul pentru avarii în afara programului.</Gap>
        </div>
      </section>
    </>
  )
}
