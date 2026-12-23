import type { Metadata } from 'next'
import { Buttons } from '@/components/Md'
import { Shell } from '@/components/Shell'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = {
  ...baseMetadata,
  title: 'Pagina nu a fost găsită | Electro Exim',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <div className="page-head lost wrap">
        <div>
          <h1>Pagina nu a fost găsită</h1>
          <p className="lead">Adresa nu există sau a fost schimbată. Folosiți meniul ori una dintre paginile de mai jos.</p>
          <p className="lead" lang="en">
            This page does not exist. <a href="/en">Go to the English home page</a>.
          </p>
          <Buttons
            actions={[
              { label: 'Pagina de început', href: '/' },
              { label: 'Contact', href: '/contact' },
            ]}
            lang="ro"
          />
        </div>
      </div>
    </Shell>
  )
}
