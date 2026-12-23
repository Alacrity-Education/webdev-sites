'use client'
import React, { useState, useSyncExternalStore } from 'react'
import type { Lang } from '@/types'

/**
 * "E-Cotații": the company takes quote requests by e-mail, with the product group in the subject.
 * Ticked parts are kept for the visit (sessionStorage) and go into the text of that e-mail.
 * Nothing is sent from the page: the visitor's own mail program opens.
 */
const EMAIL = 'sales@conemixt.ro'
const T = {
  ro: {
    subject: 'E-Cotatii',
    hello: 'Bună ziua,\n\nDorim o cotație pentru:',
    ask: ['Utilaj sau motor (model, serie)', 'Referința piesei, dacă o aveți', 'Companie', 'Cod fiscal', 'Telefon'],
    link: 'Cereți cotație',
    of: (n: number) => (n === 1 ? '1 poziție aleasă' : `${n}${n % 100 > 0 && n % 100 < 20 ? '' : ' de'} poziții alese`),
    send: 'Cereți cotația prin e-mail',
    copy: 'Copiați cererea',
    copied: 'Cererea a fost copiată',
    clear: 'Goliți lista',
    bar: 'Cererea de cotație',
  },
  en: {
    subject: 'E-Quotes',
    hello: 'Hello,\n\nPlease send us a quote for:',
    ask: ['Machine or engine (model, serial number)', 'Part reference, if you have it', 'Company', 'Fiscal code', 'Phone'],
    link: 'Ask for a quote',
    of: (n: number) => (n === 1 ? '1 item chosen' : `${n} items chosen`),
    send: 'Ask for the quote by e-mail',
    copy: 'Copy the request',
    copied: 'Request copied',
    clear: 'Clear the list',
    bar: 'Quote request',
  },
}

type Pick = { group: string; item: string }
const NONE: Pick[] = []
const cache: Partial<Record<Lang, Pick[]>> = {}
const listeners = new Set<() => void>()
const read = (lang: Lang): Pick[] => {
  if (!cache[lang]) {
    try {
      cache[lang] = JSON.parse(sessionStorage.getItem(`cotatie-${lang}`) ?? '[]') as Pick[]
    } catch {
      cache[lang] = []
    }
  }
  return cache[lang]!
}
const write = (lang: Lang, picks: Pick[]) => {
  cache[lang] = picks
  try {
    sessionStorage.setItem(`cotatie-${lang}`, JSON.stringify(picks))
  } catch {
    // Private windows can refuse storage: the list then lasts until the page is left.
  }
  listeners.forEach((l) => l())
}
const usePicks = (lang: Lang) =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => read(lang),
    () => NONE,
  )

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '')
const body = (lang: Lang, lines: string[]) =>
  `${T[lang].hello}\n${lines.map((l) => `- ${l}`).join('\n')}\n\n${T[lang].ask.map((a) => `${a}: `).join('\n')}\n`
const mail = (lang: Lang, groups: string[], lines: string[]) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(plain(`${T[lang].subject}: ${groups.length > 3 ? T[lang].of(lines.length) : groups.join(', ')}`))}&body=${encodeURIComponent(body(lang, lines).replace(/\n/g, '\r\n'))}`

export const QuoteLink: React.FC<{ lang: Lang; group: string }> = ({ lang, group }) => (
  <a className="quote-link" href={mail(lang, [group], [group])}>
    {T[lang].link}
    <span className="sr">: {group}</span>
  </a>
)

export const PickList: React.FC<{ lang: Lang; group: string; items: string[] }> = ({ lang, group, items }) => {
  const picks = usePicks(lang)
  const same = (item: string) => (p: Pick) => p.group === group && p.item === item
  return (
    <ul aria-label={group} className={items.every((i) => i.length < 13) ? 'picks picks-short' : 'picks'}>
      {items.map((item) => {
        const on = picks.some(same(item))
        return (
          <li key={item}>
            <label>
              <input
                checked={on}
                onChange={() => write(lang, on ? picks.filter((p) => !same(item)(p)) : [...picks, { group, item }])}
                type="checkbox"
              />
              <span>{item}</span>
            </label>
          </li>
        )
      })}
    </ul>
  )
}

/** Stays at the bottom of the screen while something is ticked. */
export const QuoteBar: React.FC<{ lang: Lang }> = ({ lang }) => {
  const picks = usePicks(lang)
  const [copied, setCopied] = useState(false)
  const t = T[lang]
  const lines = picks.map((p) => `${p.group}: ${p.item}`)
  return (
    <section aria-label={t.bar} className="quote-bar" hidden={!picks.length}>
      <div className="wrap">
        <p role="status">{copied ? t.copied : t.of(picks.length)}</p>
        <a className="btn" href={mail(lang, [...new Set(picks.map((p) => p.group))], lines)}>
          {t.send}
        </a>
        <button
          onClick={() =>
            navigator.clipboard?.writeText(`${EMAIL}\n\n${body(lang, lines)}`).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 2500)
            })
          }
          type="button"
        >
          {t.copy}
        </button>
        <button onClick={() => write(lang, [])} type="button">
          {t.clear}
        </button>
      </div>
    </section>
  )
}
