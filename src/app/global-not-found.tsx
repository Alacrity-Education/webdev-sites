import Link from 'next/link'
import { Shell } from '@/components/Shell'
import { texts } from '@/data/site'
import { baseMetadata } from '@/utilities/siteMetadata'
import './globals.css'

export const metadata = { ...baseMetadata, title: `${texts.notFound.title.ro} | Ramina`, description: texts.notFound.text.ro }

export default function NotFound() {
  const n = texts.notFound
  return (
    <Shell lang="ro">
      <div className="wrap page-head">
        <h1>{n.title.ro}</h1>
        <p className="lead">{n.text.ro}</p>
        <p className="actions">
          <Link className="btn" href="/">
            Pagina de început
          </Link>
          <Link className="btn btn-line" href="/en" lang="en">
            English home page
          </Link>
        </p>
      </div>
    </Shell>
  )
}
