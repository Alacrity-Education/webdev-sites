import Link from 'next/link'
import React from 'react'
import { Drawing } from '@/components/Drawing'
import { getCompany } from '@/data/site'
import { UI } from '@/i18n'
import type { Page } from '@/types'

/** Home, first screen: a section from the portfolio over the whole width, standing on the band with the title. */
export async function Opening({ page }: { page: Page }) {
  const c = await getCompany()
  const { lang, hero } = page
  const t = UI[lang]
  const w = hero.work!
  return (
    <section className="opening">
      <figure className="wrap">
        <figcaption>
          <strong>{w.title[lang]}</strong> {w.place[lang]}
        </figcaption>
        <Drawing alt={`${w.title[lang]}, ${w.place[lang]}: ${t.sectionAlt}`} eager media={w.section} />
      </figure>
      <div className="opening-band">
        <div className="wrap">
          <h1>{hero.title}</h1>
          <div>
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
        </div>
      </div>
    </section>
  )
}

/** Inner pages: the title, and where the page names one, a section from the portfolio. */
export const PageHead: React.FC<{
  page: Pick<Page, 'hero' | 'lang'>
}> = ({ page: { hero, lang } }) => {
  const w = hero.work
  return (
    <div className="page-head">
      <div className={w ? 'wrap page-head-grid' : 'wrap'}>
        <div>
          <h1>{hero.title}</h1>
          {hero.lead && <p className="lead">{hero.lead}</p>}
        </div>
        {w && (
          <figure>
            <Drawing
              alt={`${w.title[lang]}, ${w.place[lang]}: ${UI[lang].sectionAlt}`}
              eager
              media={w.section}
            />
            <figcaption>
              <strong>{w.title[lang]}</strong> {w.place[lang]}
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  )
}
