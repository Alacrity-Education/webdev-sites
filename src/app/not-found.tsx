import type { Metadata } from 'next'
import { A, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu a fost găsită | Emsar', description: 'Adresa căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <>
      <PageHead lead="Adresa nu există sau a fost schimbată." title="Pagina nu a fost găsită" />
      <div className="band lost">
        <p className="wrap actions">
          <A className="btn" href="/produse">
            Produse
          </A>
          <A className="btn btn-line" href="/contact">
            Contact
          </A>
        </p>
      </div>
    </>
  )
}
