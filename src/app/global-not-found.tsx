import type { Metadata } from 'next'

import { words } from '@content/site'
import { Tel } from '@/components/Bits'
import { Shell } from '@/components/Shell'
import { Document, siteMetadata } from '@/site/document'
import { href, LANGS } from '@/site/routes'

export const metadata: Metadata = {
  ...siteMetadata,
  title: `${words('hu').lostTitle} | Pegazus`,
  description: words('hu').lost,
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <Document lang="hu">
      <Shell lang="hu" page="home">
        <div className="wrap page-head lost">
          <h1>{words('hu').lostTitle}</h1>
          <p className="lead">{words('hu').lost} <Tel /></p>
          <p className="actions"><a className="btn" href="/">{words('hu').home}</a> <a className="btn btn-line" href={href('products', 'hu')}>{words('hu').products}</a></p>
          {LANGS.filter((l) => l !== 'hu').map((l) => (
            <p key={l} lang={l}>{words(l).lostTitle}. <a href={href('home', l)}>{words(l).home}</a></p>
          ))}
        </div>
      </Shell>
    </Document>
  )
}
