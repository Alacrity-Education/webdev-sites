import type { Metadata } from 'next'

import { CLUB, CLUB_EMAIL, LEGAL, MAP, MOBILE, MOBILE_2, PHONE, STREET, TOWN } from '@content/company'
import { CallButton, Ext, Head, Mail, Source, Tel } from '@/components/Bits'
import { Week, WeekNotes } from '@/components/Program'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Complex Sportiv Delmadi, strada Cuejdi nr. 2, Piatra Neamț. Telefon 0233 221 310, mobil 0745 923 861, e-mail delmadi@delmadi.ro.',
}

export default function Page() {
  return (
    <>
      <Head title="Contact" lead={<>{STREET}, {TOWN}</>}>
        <p className="buttons"><CallButton /> <a className="btn btn-line" href={MAP}>Deschideți harta</a></p>
      </Head>
      <section className="wrap section two">
        <div>
          <h2>Complexul</h2>
          <dl className="lines">
            <div><dt>Telefon</dt><dd><Tel n={PHONE} /></dd></div>
            <div><dt>Mobil</dt><dd><Tel n={MOBILE} /><br /><Tel n={MOBILE_2} /></dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Adresă</dt><dd>{STREET}, {TOWN}</dd></div>
            <div><dt>Parcare</dt><dd>40 de locuri</dd></div>
            <div><dt>Firmă</dt><dd>{LEGAL}<br />CUI 15520974<br />J2003000836275</dd></div>
          </dl>
          <p className="note">Conturile bancare ale firmei sunt pe <Ext to="contact.html">pagina de contact oficială</Ext>.</p>
          <h2 className="gap-above">Clubul sportiv</h2>
          <dl className="lines">
            <div><dt>Nume</dt><dd>{CLUB}<br />CUI 30881573</dd></div>
            <div><dt>Contact</dt><dd>Adrian Zaharia</dd></div>
            <div><dt>Mobil</dt><dd><Tel n={MOBILE} /><br /><Tel n={MOBILE_2} /></dd></div>
            <div><dt>E-mail</dt><dd><Mail to={CLUB_EMAIL} /></dd></div>
          </dl>
          <Source page="contact.html">Numărul locurilor de parcare este de pe prima pagină a site-ului oficial.</Source>
        </div>
        <div>
          <h2>Program</h2>
          <Week />
          <WeekNotes />
          <Source />
        </div>
      </section>
    </>
  )
}
