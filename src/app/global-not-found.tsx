import type { Metadata } from 'next'
import { Site } from '@/components/Site'
import { getPage } from '@/data/site'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata: Metadata = { ...baseMetadata, title: 'Pagina nu a fost găsită | Vegetal Strateg', description: 'Adresa căutată nu există pe acest site.' }

export default async function NotFound() {
  return (
    <Site page={(await getPage())!}>
      <div className="wrap lost">
        <h1>Pagina nu a fost găsită</h1>
        <p className="lead">Adresa nu există sau a fost schimbată.</p>
        <p className="lead" lang="en">
          This page does not exist.
        </p>
        <p className="actions">
          <a className="btn" href="/">
            Pagina de început
          </a>
          <a className="btn btn-line" href="/en" lang="en">
            English
          </a>
        </p>
      </div>
    </Site>
  )
}
