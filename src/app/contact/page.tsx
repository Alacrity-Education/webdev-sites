import type { Metadata } from 'next'
import React from 'react'
import { Address, HoursNote, ItpHours, MapLink, Missing, PageHead, ServiceHours, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Imaxim, Str. Apelor, colț cu Mihai Bravu, Ploiești. Programări 0733 118 822, telefon 0244 545 019.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap split block">
        <dl className="contact">
          <dt>Recepții și programări</dt>
          <dd><Tel to={company.booking} /></dd>
          <dt>Telefon/fax</dt>
          <dd><Tel to={company.office} />, <Tel to={company.office2} /></dd>
          <dt>Șef service</dt>
          <dd><Tel to={company.workshop} /></dd>
          <dt>Director general</dt>
          <dd><Tel to={company.director} /></dd>
          <dt>E-mail</dt>
          <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
          <dt>Adresa</dt>
          <dd>
            <Address />
            <MapLink className="" />
          </dd>
        </dl>
        <div>
          <h2>Program</h2>
          <ServiceHours />
          <ItpHours />
          <div>
            <h3>Tractări</h3>
            <p>Non-stop</p>
          </div>
          <HoursNote />
          <Missing>numărul de telefon pentru tractări.</Missing>
        </div>
      </section>
      <section className="tint">
        <div className="wrap block">
          <h2>Date firmă</h2>
          <dl className="contact small">
            <dt>CIF</dt>
            <dd>{company.cif}</dd>
            <dt>Registrul comerțului</dt>
            <dd>{company.reg}</dd>
            <dt>IBAN, {company.bank}</dt>
            <dd>{company.iban}</dd>
          </dl>
          <p className="source">Înainte de o plată prin bancă, confirmați contul la telefon.</p>
        </div>
      </section>
    </>
  )
}
