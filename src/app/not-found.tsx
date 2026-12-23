import type { Metadata } from 'next'

import { Buttons, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există.' }

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <div className="wrap lost"><p><a href="/">Înapoi la prima pagină</a></p><Buttons /></div>
    </>
  )
}
