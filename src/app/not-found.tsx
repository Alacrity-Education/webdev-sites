import type { Metadata } from 'next'

import { CallButton, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există.' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <p className="wrap buttons section-tail"><a className="btn" href="/">Prima pagină</a><CallButton line /></p>
    </>
  )
}
