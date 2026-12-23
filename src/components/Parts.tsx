'use client'
import React from 'react'
import type { Lang, Part } from '@/types'
import { toggle, useRequest } from './request'

/** Parts as buttons: pressing one puts it in the request for a quote, pressing again takes it out. */
export const Parts: React.FC<{ items: Part[]; lang: Lang }> = ({ items, lang }) => {
  const picked = useRequest()
  return (
    <ul className="parts">
      {items.map(([code, brand, ro, en]) => {
        const key = `${code}|${brand}`
        const on = picked.includes(key)
        const what = lang === 'ro' ? ro : en
        return (
          <li key={key}>
            <button aria-pressed={on} className="part" onClick={() => toggle(key)} type="button">
              <span>
                <b>{code.replace(/(\d) (?=(?:ML|mm|m)\b)/g, '$1\u00a0')}</b>
                <small>{what ? what : brand}</small>
              </span>
              <svg aria-hidden="true" height="18" viewBox="0 0 18 18" width="18">
                <path d={on ? 'M3 9.5l4 4 8-9' : 'M9 3v12M3 9h12'} fill="none" stroke="currentColor" strokeWidth="2.25" />
              </svg>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
