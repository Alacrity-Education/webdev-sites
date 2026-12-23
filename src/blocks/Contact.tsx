import React from 'react'
import { A } from '@/components/Link'
import { getCompany } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

export async function ContactCard({ lang }: { lang: Lang }) {
  const c = await getCompany()
  const t = UI[lang]
  return (
    <section className="band">
      <dl className="wrap contact">
        <div className="big">
          <dt>{t.phone}</dt>
          <dd>
            <a className="nowrap" href={`tel:${c.phoneHref}`}>
              {c.phone[lang]}
            </a>
          </dd>
        </div>
        <div className="big">
          <dt>{t.email}</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>
            {c.legalName}
            {c.address[lang].map((l) => (
              <React.Fragment key={l}>
                <br />
                {l}
              </React.Fragment>
            ))}
            <br />
            <A href={c.map} lang={lang}>
              {t.map}
            </A>
          </dd>
        </div>
        <div>
          <dt>{t.fax}</dt>
          <dd className="nowrap">{c.fax[lang]}</dd>
        </div>
        <div>
          <dt>{t.hours}</dt>
          <dd>
            {t.before}
            <br />
            <span className="todo">{t.hoursTodo}</span>
          </dd>
        </div>
        <div>
          <dt>{t.company}</dt>
          <dd>
            <span className="todo">{t.companyTodo}</span>
          </dd>
        </div>
      </dl>
    </section>
  )
}
