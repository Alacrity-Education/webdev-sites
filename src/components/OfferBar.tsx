'use client'

import React, { useState } from 'react'
import { type Lang, T } from '@/i18n'
import { empty, useOfferList } from '@/utilities/offerList'

/** Appears at the bottom of the screen once an article is ticked, on every page. */
export function OfferBar({ email, lang }: { email: string; lang: Lang }) {
  const list = useOfferList()
  const [said, setSaid] = useState('')
  const t = T[lang].list
  if (!list.length) return null
  const text = [t.hello, '', t.ask, ...list.map((n) => `- ${n}; ${t.quantity}`), '', t.myPhone].join('\r\n')
  const copy = (done: string) =>
    navigator.clipboard.writeText(text).then(
      () => setSaid(done),
      () => setSaid(t.notCopied),
    )
  const mail = (body: string) => `mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`
  // Some mail programs cut or refuse addresses over about 2000 characters: a long list is copied instead, to be pasted.
  const long = mail(text).length > 1900
  return (
    <aside aria-label={t.title} className="offer-bar">
      <div className="wrap">
        <details>
          <summary>
            {t.title}: <strong>{list.length === 1 ? t.one : t.many.replace('{n}', `${list.length}${lang === 'ro' && (list.length % 100 === 0 || list.length % 100 >= 20) ? ' de' : ''}`)}</strong>
          </summary>
          <ul className="bullets">
            {list.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </details>
        <p className="actions">
          <a className="btn" href={mail(long ? t.here : text)} onClick={() => long && void copy(t.paste)}>
            {t.send}
          </a>
          <button className="btn btn-line" onClick={() => void copy(t.copied)} type="button">
            {t.copy}
          </button>
          <button
            className="btn btn-line"
            onClick={() => {
              setSaid('')
              empty()
            }}
            type="button"
          >
            {t.empty}
          </button>
        </p>
        <p aria-live="polite" className="offer-said">
          {said}
        </p>
      </div>
    </aside>
  )
}
