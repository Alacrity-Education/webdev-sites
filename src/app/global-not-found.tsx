import type { Metadata } from 'next'

import { Document } from '@/components/Document'
import { FoamCar } from '@/components/Drawings'
import { PageHead } from '@/components/ui'
import { menu } from '@/lib/data'
import { siteMetadata } from '@/lib/meta'

export const metadata: Metadata = { ...siteMetadata, title: 'Pagina nu există | Media-Trans', description: 'Adresa nu duce la nicio pagină a site-ului.' }

export default function NotFound() {
  return (
    <Document>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată. Alegeți una dintre paginile de mai jos."><FoamCar /></PageHead>
      <section className="wrap section">
        <ul className="plain-links">{menu.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
      </section>
    </Document>
  )
}
