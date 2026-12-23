import type { Metadata } from 'next'

import { PageHead } from '@/components/Bits'
import { Html, layoutMeta } from '@/components/Html'

import './site-menu.css'
import './globals.css'

export const metadata: Metadata = { ...layoutMeta('ro'), title: 'Pagina nu există | Romcargo Maritim', description: 'Pagina căutată nu există.' }

export default function NotFound() {
  return (
    <Html l="ro">
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <div className="wrap tail">
        <p className="buttons"><a className="btn" href="/">Prima pagină</a><a className="btn btn-line" href="/en" lang="en">English home page</a></p>
      </div>
    </Html>
  )
}
