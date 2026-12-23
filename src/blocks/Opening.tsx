import Link from 'next/link'
import React from 'react'
import { getCompany } from '@/data/site'
import { UI } from '@/i18n'
import type { Page } from '@/types'
import { Dam } from './Dam'

/** Home, first screen: the title stands in the water that the gate holds back. */
export async function Opening({ page }: { page: Page }) {
  const c = await getCompany()
  const { lang, hero } = page
  const t = UI[lang]
  return (
    <section className="opening">
      <div className="wrap">
        <div className="opening-text">
          <h1>{hero.title}</h1>
          <p className="lead">{hero.lead}</p>
          <p className="actions">
            <a className="btn" href={`tel:${c.phoneHref}`}>
              {t.call} {c.phone[lang]}
            </a>
            <Link className="btn btn-line" href={t.contactHref}>
              {t.offer}
            </Link>
          </p>
        </div>
        <Dam lang={lang} />
      </div>
    </section>
  )
}

export const PageHead: React.FC<{ page: Pick<Page, 'hero'> }> = ({ page: { hero } }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{hero.title}</h1>
      <p className="lead">{hero.lead}</p>
    </div>
  </div>
)
