'use client'
import { useState } from 'react'

import type { OrderTexts } from '@/content'
import type { Link } from '@/lib/data'

type Section = { id: string; name: string; items: string[]; drawing: React.ReactNode; photos: React.ReactNode }

/**
 * The product list with a tick box on each line. The chosen lines become the text of an e-mail
 * in the visitor's own mail program; nothing is sent or stored by this site.
 */
export const OrderList = ({ sections, t, email, phone }: { sections: Section[]; t: OrderTexts; email: string; phone: Link }) => {
  // name of the product -> size and quantity as typed
  const [list, setList] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState(false)
  const change = (next: Record<string, string>) => {
    setList(next)
    setCopied(false)
  }
  const toggle = (item: string) => {
    const { [item]: was, ...rest } = list
    change(was === undefined ? { ...list, [item]: '' } : rest)
  }
  const chosen = sections.flatMap((s) => s.items).filter((item) => item in list)
  const text = `${t.greeting}\n${chosen.map((item) => `- ${item}${list[item]!.trim() && `: ${list[item]!.trim()}`}`).join('\n')}\n`

  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="group">
          <div className="group-tile">{s.drawing}</div>
          <div className="group-list">
            <h2>{s.name}</h2>
            <ul>
              {s.items.map((item) => (
                <li key={item}>
                  <label>
                    <input type="checkbox" checked={item in list} onChange={() => toggle(item)} />
                    <span>{item}</span>
                  </label>
                  {item in list && (
                    <input
                      type="text"
                      aria-label={`${t.size}: ${item}`}
                      placeholder={t.placeholder}
                      value={list[item]}
                      onChange={(e) => change({ ...list, [item]: e.target.value })}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
          {s.photos}
        </section>
      ))}
      <div className="order" role="region" aria-label={t.region} hidden={!chosen.length}>
        <div className="wrap">
          <p aria-live="polite"><strong>{chosen.length} {chosen.length === 1 ? t.one : t.many}</strong></p>
          <a className="button strong" href={`mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`}>{t.send}</a>
          <button type="button" className="button" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => {})}>
            {copied ? t.copied : t.copy}
          </button>
          <a className="button order-call" href={phone.href}>{phone.label}</a>
          <button type="button" className="order-clear" onClick={() => change({})}>{t.clear}</button>
        </div>
      </div>
    </>
  )
}
