'use client'
import Link from 'next/link'
import React, { useRef, useState } from 'react'
import { YouTube } from './Embed'
import { formatDate } from './dates'
import type { NewsDoc } from './types'
import { keep } from './ui'

const FIRST = 12

/** All news with a filter by the centre's own categories. `plain` leaves out the filter. */
export const NewsList: React.FC<{ news: NewsDoc[]; plain?: boolean }> = ({ news, plain }) => {
  const [cat, setCat] = useState('')
  const [all, setAll] = useState(false)
  const found = news.filter((n) => !cat || n.cat === cat)
  // The older items are in the page for visitors without JavaScript; the stylesheet hides them otherwise.
  const folded = !plain && !all && !cat && found.length > FIRST
  const list = useRef<HTMLOListElement>(null)
  const showAll = () => {
    setAll(true)
    // The button goes away, so the keyboard continues from the first item it brought in.
    requestAnimationFrame(() => list.current?.children[FIRST]?.querySelector<HTMLElement>('h3 a')?.focus())
  }
  return (
    <>
      {!plain && (
        <div className="filters" role="group" aria-label="Alege categoria">
          {['', ...new Set(news.map((n) => n.cat))].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c || 'Toate'}
            </button>
          ))}
        </div>
      )}
      <ol className="news" ref={list}>
        {found.map((n, i) => (
          <li key={n.id} className={folded && i >= FIRST ? 'later' : undefined}>
            <p className="news-meta">
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              {!plain && <span>{n.cat}</span>}
            </p>
            <div>
              <h3>
                {n.href.startsWith('/') ? (
                  <Link href={n.href}>{keep(n.title)}</Link>
                ) : (
                  <a href={n.href}>
                    {keep(n.title)}
                    {n.href.endsWith('.pdf') ? <span className="file">{'\u00a0(PDF)'}</span> : <><span aria-hidden="true">{'\u00a0↗'}</span><span className="sr-only"> (pe site-ul oficial)</span></>}
                  </a>
                )}
              </h3>
              {n.text && <p>{n.text}</p>}
              {n.film && <YouTube id={n.film} title={n.title} inline />}
            </div>
          </li>
        ))}
      </ol>
      {folded && (
        <button type="button" className="button more" onClick={showAll}>
          Arată toate cele {found.length} de noutăți
        </button>
      )}
    </>
  )
}
