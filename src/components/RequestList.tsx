'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Lang } from '@/types'
import { clear, toggle, useRequest } from './request'
import { EMAIL, T } from './strings'

/** The picked parts, ready to leave as an e-mail from the visitor's own mail program. */
export const RequestList: React.FC<{ lang: Lang }> = ({ lang }) => {
  const items = useRequest()
  const [note, setNote] = useState('')
  const t = T[lang]
  if (!items.length)
    return (
      <>
        <p>{t.empty}</p>
        <p className="actions">
          <Link className="btn btn-line" href={t.products}>
            {t.toList}
          </Link>
        </p>
      </>
    )
  const names = items.map((i) => i.replace('|', ' · '))
  const text = `${t.hello}\n\n${names.map((n) => `- ${n}, ${t.qty}`).join('\n')}\n\n${t.bye}\n`
  return (
    <>
      <ul className="request">
        {items.map((item, i) => (
          <li key={item}>
            <span>{names[i]}</span>
            <button onClick={() => toggle(item)} type="button">
              {t.remove}
              <span className="sr"> {names[i]}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="actions">
        <a className="btn" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text)}`}>
          {t.mail}
        </a>
        <button
          className="btn btn-line"
          onClick={() =>
            navigator.clipboard
              .writeText(text)
              .then(() => setNote(t.copied))
              .catch(() => setNote(t.copyFailed))
          }
          type="button"
        >
          {t.copy}
        </button>
        <button className="btn btn-line" onClick={clear} type="button">
          {t.clear}
        </button>
      </p>
      <p aria-live="polite" className="note">
        {note}
      </p>
    </>
  )
}
