import type { Metadata } from 'next'

import { FAX } from '@content/company'
import { Address, Cross, Gap, Mail, nb, PageHead, Request, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'SOSAN S.R.L., Bd. Decebal nr. 11/48, Baia Mare. Telefon: 0745 133 230. E-mail: sosansrl@yahoo.es.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="crosses">
        <Cross title="Telefon și e-mail">
          <p className="big"><Tel /></p>
          <p className="big"><Mail /></p>
          <p>Fax: {nb(FAX)}</p>
          <Gap>programul de lucru.</Gap>
        </Cross>
        <Cross title="Adresa"><Address /></Cross>
        <Cross title="Cum cereți o ofertă" id="oferta"><Request /></Cross>
      </div>
    </>
  )
}
