import type { Metadata } from 'next'

import { CallButtons, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Pagina nu există | Riana',
  description: 'Pagina căutată nu există. Mergeți la catalog sau sunați la 0742 578 187.',
}

export default function NotFound() {
  return (
    <>
      <PageHead title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată." />
      <div className="wrap section">
        <p><a href="/sicrie-complet-echipate">Sicrie complet echipate</a> · <a href="/respete-sicriu">Respete sicriu</a> · <a href="/">Prima pagină</a></p>
        <CallButtons />
      </div>
    </>
  )
}
