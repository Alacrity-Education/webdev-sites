import Link from 'next/link'
import React from 'react'
import { Shell } from '@/site/components/Shell'
import { PageHead } from '@/site/components/ui'
import { font } from '@/site/font'
import { base } from '@/site/meta'
import { PATHS, T } from '@/site/strings'
import '@/site/site.css'
import '@/site/site-menu.css'

export const metadata = { ...base, title: `${T.ro.lostTitle} | FD Ingredients`, description: T.ro.lostText }

export default function NotFound() {
  return (
    <html className={font.variable} lang="ro">
      <body>
        <Shell lang="ro" path={PATHS.home}>
          <div className="lost">
            <PageHead lead={T.ro.lostText} title={T.ro.lostTitle}>
              <p className="actions">
                <Link className="btn" href={PATHS.portfolio.ro}>
                  {T.ro.portfolio}
                </Link>
                <Link className="btn btn-line" href={PATHS.contact.ro}>
                  {T.ro.contact}
                </Link>
              </p>
              <p lang="en">
                {T.en.lostTitle}. <Link href={PATHS.home.en}>English home page</Link>
              </p>
            </PageHead>
          </div>
        </Shell>
      </body>
    </html>
  )
}
