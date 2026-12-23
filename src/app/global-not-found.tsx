import type { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Buttons } from '@/components/Md'
import { Root, rootMetadata } from '@/site/Root'

export const metadata: Metadata = {
  ...rootMetadata,
  title: 'Pagina nu a fost găsită | Maria Rosetti Tower',
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Root lang="ro">
      <Header lang="ro" />
      <main id="content">
        <section className="head head-plain">
          <div className="head-text">
            <h1>Pagina nu a fost găsită</h1>
            <p className="lead">
              Adresa nu există sau a fost schimbată. <span lang="en">This page does not exist.</span>
            </p>
            <Buttons
              actions={[
                { label: 'Pagina de început', href: '/' },
                { label: 'English home page', href: '/en' },
              ]}
            />
          </div>
        </section>
      </main>
      <Footer lang="ro" />
    </Root>
  )
}
