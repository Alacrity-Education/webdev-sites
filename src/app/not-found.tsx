import type { Metadata } from 'next'

import { PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există. Vezi excursiile și cursele Viltrans sau sună-ne.' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <div className="wrap section"><p className="buttons"><a className="btn" href="/">Prima pagină</a> <a className="btn btn-line" href="/contact">Contact</a></p></div>
    </>
  )
}
