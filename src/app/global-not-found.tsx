import type { Metadata } from 'next'

import { CallButtons } from '@/components/Bits'
import { Shell, shellMetadata } from '@/components/Shell'
import { PHONES } from '@content/site'

export const metadata: Metadata = {
  ...shellMetadata,
  title: 'Pagina nu există | DenisAlex',
  description: 'Pagina căutată nu există. Sunați la 0722 607 548 sau mergeți la prima pagină.',
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <div className="page-head"><div className="wrap">
        <h1>Pagina nu există</h1>
        <p className="lead">Adresa este greșită sau pagina a fost mutată. Ne puteți suna oricând.</p>
        <CallButtons numbers={PHONES.funeral} lang="ro" />
        <p className="after"><a href="/">Prima pagină</a> · <a href="/en" lang="en">English home page</a></p>
      </div></div>
    </Shell>
  )
}
