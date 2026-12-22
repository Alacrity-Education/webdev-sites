import type { Metadata } from 'next'

import { CallButton, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există. Căutați traseul după localitate sau sunați.' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <div className="wrap section"><p className="buttons"><a className="btn" href="/trasee">Trasee</a> <CallButton /></p></div>
    </>
  )
}
