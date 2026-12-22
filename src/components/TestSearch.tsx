'use client'
import React, { useEffect, useState } from 'react'
import { type Lang, UI } from '@/i18n'
import type { Test, TestGroup } from '@/types'
import { fold } from '@/utilities/text'
import { tel } from '@/utilities/phone'

/** The list of tests, filtered by text, group and insurance contract. The address keeps the search, so it can be shared.
 *  Any language finds a test, whatever the page's language. */
export const TestSearch: React.FC<{ groups: TestGroup[]; example: string; phone: string; lang: Lang }> = ({ groups, example, phone, lang }) => {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('')
  const [insured, setInsured] = useState(false)
  const ui = UI[lang]

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    setQ(p.get('q') ?? '')
    const g = p.get('grup') ?? ''
    setGroup(groups.some((x) => x.id === g) ? g : '')
    setInsured(p.get('cjas') === '1')
  }, [groups])

  const update = (nq: string, ng: string, ni: boolean) => {
    setQ(nq)
    setGroup(ng)
    setInsured(ni)
    const p = new URLSearchParams()
    if (nq.trim()) p.set('q', nq.trim())
    if (ng) p.set('grup', ng)
    if (ni) p.set('cjas', '1')
    window.history.replaceState(window.history.state, '', window.location.pathname + (p.size ? `?${p}` : ''))
  }

  const words = fold(q).split(/\s+/).filter(Boolean)
  const found = groups
    .filter((g) => !group || g.id === group)
    .map((g) => ({
      ...g,
      tests: g.tests.filter((t) => {
        if (insured && !t.cjas) return false
        const text = fold(`${t.name} ${t.hu ?? ''} ${t.en ?? ''} ${t.words ?? ''} ${g.name}`)
        return words.every((w) => text.includes(w))
      }),
    }))
    .filter((g) => g.tests.length)
  const n = found.reduce((sum, g) => sum + g.tests.length, 0)

  return (
    <>
      <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="t-q">{ui.search}</label>
        <div>
          <input id="t-q" onChange={(e) => update(e.target.value, group, insured)} placeholder={`${ui.example} ${example}`} type="search" value={q} />
        </div>
        <fieldset>
          <legend className="sr">{ui.group}</legend>
          {[{ id: '', name: ui.all }, ...groups].map((g) => (
            <label className="chip" key={g.id}>
              <input checked={group === g.id} name="grup" onChange={() => update(q, g.id, insured)} type="radio" value={g.id} />
              {g.name}
            </label>
          ))}
        </fieldset>
        <label className="check">
          <input checked={insured} onChange={(e) => update(q, group, e.target.checked)} type="checkbox" />
          {ui.onlyInsured}
        </label>
      </form>
      <p aria-live="polite" className="result-count">
        <strong>{n ? ui.count(n) : ui.nothing}</strong>
      </p>
      {!n && (
        <p>
          {ui.tryAgain} <a href={tel(phone)}>{phone}</a>.{' '}
          <button className="as-link" onClick={() => update('', '', false)} type="button">
            {ui.showAll}
          </button>
        </p>
      )}
      {found.map((g) => (
        <section className="test-group" id={g.id} key={g.id}>
          <h2>{g.name}</h2>
          <ul className="rows">
            {g.tests.map((t) => (
              <li key={t.nr}>
                <Name lang={lang} test={t} />
                {t.cjas && <span className="tag">{ui.insured}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}

/** Translated name with the Romanian one under it, as on a referral slip; otherwise the Romanian name, marked as such. */
const Name: React.FC<{ test: Test; lang: Lang }> = ({ test, lang }) => {
  const own = lang === 'ro' ? undefined : test[lang]
  if (lang === 'ro') return <span>{test.name}</span>
  return own ? (
    <span>
      {own}
      <small lang="ro">{test.name}</small>
    </span>
  ) : (
    <span lang="ro">{test.name}</span>
  )
}
