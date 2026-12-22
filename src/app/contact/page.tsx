import type { Metadata } from 'next'

import { FAX, MAIL, MAP, PHONE, PHONE2, official } from '@content/company'
import { Gap, Mail, PageHead, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Contact', description: 'Telefoanele, adresele de e-mail și sediul Obadă Trans și Transmontana din Horezu, județul Vâlcea.' }

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Sediul central este în Horezu, str. General Magheru nr. 9, județul Vâlcea." />
      <div className="wrap section two">
        <section>
          <h2>Telefoane</h2>
          <p><Tel n={PHONE} className="big" /><br /><Tel n={PHONE2} className="big" /><br /><Tel n={FAX} className="big" /> (tel./fax)</p>
          <p><a href={MAP}>Punctul de pe harta oficială, în Google Maps</a></p>
          <Gap>Programul telefonic și numărul dedicat rezervărilor nu sunt publicate pe site-ul oficial.</Gap>
        </section>
        <section>
          <h2>E-mail</h2>
          <dl className="facts">
            <div><dt>General</dt><dd><Mail /></dd></div>
            <div><dt>Rezervări</dt><dd><Mail to={MAIL.booking} /></dd></div>
            <div><dt>ITP și service</dt><dd><Mail to={MAIL.service} /></dd></div>
            <div><dt>Evenimente</dt><dd><Mail to={MAIL.events} /></dd></div>
            <div><dt>Parteneri</dt><dd><Mail to={MAIL.partners} /></dd></div>
            <div><dt>Alte adrese</dt><dd><Mail to={MAIL.obada} /><br /><Mail to={MAIL.transmontana} /></dd></div>
          </dl>
        </section>
      </div>
      <section className="band">
        <div className="wrap section prose">
          <h2>Adrese</h2>
          <dl className="facts wide">
            <div><dt>Sediu central</dt><dd>Horezu, str. General Magheru nr. 9: autogara Transmontana, stația ITP, service-ul auto</dd></div>
            <div><dt>Autogara Râmnicu Vâlcea</dt><dd>str. Crișan nr. 5, Complex M</dd></div>
            <div><dt>Restaurant Mioritza</dt><dd>Horezu, str. Tudor Vladimirescu nr. 65</dd></div>
            <div><dt>Sediu social</dt><dd>SC OBADĂ TRANS SRL, Oteșani, județul Vâlcea</dd></div>
          </dl>
          <Source url={official.contact} also={[official.service, official.restaurant]} />
        </div>
      </section>
    </>
  )
}
