import type { Metadata } from 'next'

import { LEGAL_NAME } from '@content/company'
import { Address, Gap, Mail, PageHead, Phone, RequestList } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Ako Cecic. Ce să scrieți într-o cerere de ofertă pentru transport de mărfuri generale sau ADR.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap section-tail">
        <p className="big"><Mail /></p>
        <dl className="facts">
          <div><dt>Firma</dt><dd>{LEGAL_NAME}</dd></div>
          <div><dt>Telefon</dt><dd><Phone /></dd></div>
          <div><dt>Adresă</dt><dd><Address /></dd></div>
          <div><dt>Program</dt><dd><Gap /></dd></div>
          <div><dt>CUI și număr de înregistrare</dt><dd><Gap /></dd></div>
        </dl>
      </section>

      <section className="band" id="oferta">
        <div className="wrap section ask">
          <div>
            <h2>Cererea de ofertă</h2>
            <p>Ce să cuprindă, ca firma să vă poată răspunde.</p>
          </div>
          <RequestList />
        </div>
      </section>
    </>
  )
}
