import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Buttons } from '@/components/Md'

export const metadata: Metadata = {
  title: 'Pagina nu a fost găsită | Palcom International',
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="content">
        <section className="head">
          <div className="wrap">
            <div className="head-text">
              <h1>Pagina nu a fost găsită</h1>
              <p className="lead">Adresa nu există sau a fost schimbată.</p>
              <Buttons
                actions={[
                  { label: 'Pagina de început', href: '/' },
                  { label: 'Contact', href: '/contact' },
                ]}
              />
            </div>
          </div>
          <div aria-hidden="true" className="eave" />
        </section>
      </main>
    </>
  )
}
