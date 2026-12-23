'use client'
import React from 'react'
import type { Size } from '@/types'
import { toggle, useRequest } from './request'

/** Every published size of one fastener; a press puts it in the request. */
export const SizeTable: React.FC<{ title: string; sizes: Size[] }> = ({ title, sizes }) => {
  const picked = useRequest()
  const chip = (label: string, text: string) => {
    const line = `${title}, ${label}`
    return (
      <button aria-label={label} aria-pressed={picked.includes(line)} className="chip" key={label} onClick={() => toggle(line)} type="button">
        {text}
      </button>
    )
  }
  if (sizes.every((s) => !s.l.length)) return <div className="chips">{sizes.map((s) => chip(s.d, s.d))}</div>
  return (
    <dl className="sizes">
      {sizes.map((s) => (
        <div key={s.d}>
          <dt>{s.d}</dt>
          <dd className="chips">{s.l.map((l) => chip(`${s.d} × ${l}`, String(l)))}</dd>
        </div>
      ))}
    </dl>
  )
}
