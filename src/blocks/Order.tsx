import React from 'react'
import { Measure } from '@/components/Drawing'
import { A, joined, List } from '@/components/Md'
import { getContact } from '@/data/site'
import { T } from '@/i18n'
import type { Lang } from '@/types'

/** What to send for an offer, beside a drawing of the two dimensions, and the ways to send it.
 *  The e-mail opens with these points already written, ready to fill in. */
export async function Order({ lang, title, text, list, subject, body, formUrl, formLabel }: { lang: Lang; title: string; text: string; list: string[]; subject: string; body: string[]; formUrl: string; formLabel: string }) {
  const [c, t] = [await getContact(), T[lang]]
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join('\r\n'))}`
  return (
    <section className="band tone-pale" id="oferta">
      <div className="wrap split order">
        <div className="prose">
          <h2>{title}</h2>
          <p>{joined(text)}</p>
          <List items={list} lang={lang} />
          <p className="actions">
            <a className="btn" href={mail}>
              {t.email}
            </a>
            <a className="btn btn-line" href={c.phone.href}>
              {c.phone.label}
            </a>
          </p>
          <p>
            <A href={formUrl} lang={lang}>
              {formLabel}
            </A>
          </p>
        </div>
        <Measure height={t.height} width={t.width} />
      </div>
    </section>
  )
}
