import type { Metadata } from 'next'

import { MOBILE, PHONE } from '@content/company'
import { Head, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Head title="Pagina nu există">
      <p className="lead">Adresa este greșită sau pagina a fost mutată.</p>
      <p className="buttons"><a className="btn" href="/">Mergi la prima pagină</a></p>
      <p className="after">Ne găsiți și la telefon: <Tel n={PHONE} /> sau <Tel n={MOBILE} />.</p>
    </Head>
  )
}
