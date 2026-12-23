import type { Metadata } from 'next'

import { CallButton, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există. Deschideți orarul autogării sau sunați.' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <div className="wrap section"><p className="buttons"><CallButton /> <a className="btn btn-line" href="/autogara">Orarul curselor</a></p></div>
    </>
  )
}
