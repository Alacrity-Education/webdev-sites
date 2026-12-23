import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Html, siteMetadata } from '@/components/Html'
import { Buttons } from '@/components/Md'

export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Pagina nu a fost găsită | Nervia',
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Html lang="ro">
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
                  { label: 'Terenuri de vânzare', href: '/terenuri' },
                ]}
              />
            </div>
          </div>
        </section>
      </main>
    </Html>
  )
}
