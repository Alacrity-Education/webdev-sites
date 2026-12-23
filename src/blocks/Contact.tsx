import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { ui } from '@/i18n'
import type { Action, Company, WithLang } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { tel } from '@/utilities/phone'

/** Everything the firm publishes to be reached by, and the way to its own form. */
export const Contact: React.FC<WithLang & { title: string; text: string[]; actions: Action[] }> = async ({ lang, title, text, actions }) => {
  const c = await getGlobal<Company>('company')
  const t = ui[lang]
  return (
    <div className="wrap contact">
      <dl>
        {c.phones.map((p) => (
          <div key={p.number}>
            <dt>
              {t[p.kind]}
              {p.network && ` (${p.network})`}
            </dt>
            <dd className="big">
              <a href={tel(p.number)}>{p.number}</a>
            </dd>
          </div>
        ))}
        <div>
          <dt>{t.email}</dt>
          {c.emails.map((e) => (
            <dd className="big mail" key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>
            {c.name}, {joined(c.street)}, {joined(c.town[lang])}
            <br />
            {t.visit}
          </dd>
        </div>
      </dl>
      <div className="form-card">
        <h2>{joined(title)}</h2>
        <Paragraphs lang={lang} text={text} />
        <Buttons actions={actions} lang={lang} />
      </div>
    </div>
  )
}
