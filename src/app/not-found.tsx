import type { Metadata } from 'next'

import { PHONE } from '@content/company'
import { CallButton, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există. Vezi excursiile și cursele Viltrans sau sună-ne.' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <p className="wrap section buttons"><CallButton n={PHONE} /> <a className="btn btn-line" href="/">Prima pagină</a></p>
    </>
  )
}
