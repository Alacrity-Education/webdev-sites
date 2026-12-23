import React from 'react'
import { A } from '@/components/Link'
import { getCompany } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

const Lines: React.FC<{ items: string[] }> = ({ items }) => (
  <>
    {items.map((l) => (
      <React.Fragment key={l}>
        {l}
        <br />
      </React.Fragment>
    ))}
  </>
)

export async function ContactCard({ lang }: { lang: Lang }) {
  const c = await getCompany()
  const t = UI[lang]
  return (
    <section className="band contact-card">
      <div className="wrap contact">
        <dl className="contact-main">
          <div>
            <dt>{t.phone}</dt>
            <dd>
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t.email}</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
        </dl>
        <dl className="contact-more">
          <div>
            <dt>{t.address}</dt>
            <dd>
              <Lines items={c.address[lang]} />
              {t.before}
              <br />
              <A href={c.map} lang={lang}>
                {t.map}
              </A>
            </dd>
          </div>
          <div>
            <dt>{t.hours}</dt>
            <dd>
              <span className="todo">{t.hoursTodo}</span>
            </dd>
          </div>
          <div>
            <dt>{t.form}</dt>
            <dd>
              <A href={c.form[lang]} lang={lang}>
                {t.formLink}
              </A>
            </dd>
          </div>
          <div>
            <dt>{t.fax}</dt>
            <dd className="nowrap">{c.phone}</dd>
          </div>
          <div>
            <dt>{t.company}</dt>
            <dd>
              {c.legalName}
              <br />
              <Lines items={c.fiscal[lang]} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
