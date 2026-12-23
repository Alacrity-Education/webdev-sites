import type { Metadata } from 'next'
import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'
import { SITE_NAME, T } from '@/site/strings'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${T.ro.notFound.title} | ${SITE_NAME}`,
  description: T.ro.notFound.text,
}

export default function NotFound() {
  return (
    <Document lang="ro">
      <Shell lang="ro" page="home">
        <div className="title-band">
          <div className="wrap">
            <h1>{T.ro.notFound.title}</h1>
            <p className="lead">{T.ro.notFound.text}</p>
            <p className="buttons">
              <a className="btn" href="/">Prima pagină</a>
              <a className="btn line" href="/produse">Produse</a>
            </p>
            <p lang="en">
              Page not found. <a href="/en">Go to the English home page</a>
            </p>
          </div>
        </div>
      </Shell>
    </Document>
  )
}
