import type { Metadata } from 'next'
import React from 'react'
import { Address, Hours, MapLink, Missing, Out, PageHead, Photo, Tel } from '@/components/Bits'
import { company, pages } from '@/site/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'AD Paneuro, Pitești, A1, km 107, ieșirea Catanele. Service 0747 054 530, ITP 0740 222 240, piese 0726 196 051.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap split block">
        <dl className="contact">
          <dt>Programări service</dt>
          <dd className="main">
            <Tel to={company.service} />
          </dd>
          <dt>Programări ITP</dt>
          <dd className="main">
            <Tel to={company.itp} />
          </dd>
          <dt>Piese auto</dt>
          <dd className="main">
            <Tel to={company.parts} />
          </dd>
          <dt>Telefon fix</dt>
          <dd>
            <Tel to={company.office} />
          </dd>
          <dt>E-⁠mail</dt>
          <dd>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </dd>
          <dt>Facebook</dt>
          <dd>
            <Out href={company.facebook}>AdPaneuro</Out>
          </dd>
        </dl>
        <div>
          <h2>Program</h2>
          <Hours />
          <h2>Mesaj scris</h2>
          <p>Trimiteți un e-⁠mail sau folosiți formularul de pe site-⁠ul firmei.</p>
          <Out className="button plain" href={pages.contact}>
            Formularul de contact
          </Out>
        </div>
      </section>

      <section className="tint" id="harta">
        <div className="wrap split">
          <div>
            <h2>Cum ajungeți</h2>
            <Address />
            <p>Clădirea are firma albastră AD GARAGE deasupra recepției. Hala de tinichigerie și vopsitorie este în spatele curții.</p>
            <MapLink />
            <p className="source">Harta se deschide la centrul hărții de pe pagina de contact a firmei. Fotografia este din 2019.</p>
          </div>
          <Photo name="curte" />
        </div>
      </section>

      <section className="wrap two block">
        <div>
          <h2>Adresele firmei</h2>
          <dl className="rows">
            <dt>Punct de lucru</dt>
            <dd>
              Com. Căteasca, sat Recea <span className="nb">nr. 110 C</span>, jud. Argeș
            </dd>
            <dt>Sediul</dt>
            <dd>
              Pitești, str. Frații Golești <span className="nb">nr. 95</span>, jud. Argeș
            </dd>
          </dl>
          <Missing>dacă punctul de lucru din Recea este chiar service-⁠ul de pe A1 și de unde se ridică piesele.</Missing>
        </div>
        <div>
          <h2>Datele dvs.</h2>
          <p>
            Firma spune că folosește datele din formulare numai pentru cererea trimisă și că nu dă altora adresa de e-⁠mail sau
            numărul de telefon. Puteți cere ștergerea lor.
          </p>
          <Out className="more" href={pages.terms}>
            Termeni și condiții
          </Out>
        </div>
      </section>
    </>
  )
}
