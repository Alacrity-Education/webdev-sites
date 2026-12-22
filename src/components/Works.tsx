'use client'
import React, { useEffect, useState } from 'react'
import { groups, total, type Work } from '@/site/works'

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, "'")
const hit = (work: Work, words: string[]) => {
  const text = plain([work.what, work.where, work.who].join(' '))
  return words.every((w) => text.includes(w))
}

/** The whole list is in the page; the search only hides what does not match. */
export function Works() {
  const [find, setFind] = useState('')
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('cauta')
    if (q) setFind(q)
  }, [])
  const words = plain(find).split(/\s+/).filter(Boolean)
  const shown = groups.map((g) => ({ ...g, rows: g.works.map((work, i) => ({ work, n: i + 1 })).filter((r) => hit(r.work, words)) }))
  const count = shown.reduce((n, g) => n + g.rows.length, 0)

  return (
    <>
      <div className="find">
        <label htmlFor="cauta">Căutați după localitate, județ sau beneficiar</label>
        <input autoComplete="off" id="cauta" onChange={(e) => setFind(e.target.value)} placeholder="de exemplu: Reșița" type="search" value={find} />
        <p aria-live="polite">
          {words.length === 0 ? `${total} de poziții în listă` : count === 0 ? 'Nicio lucrare găsită' : count === 1 ? 'O lucrare găsită' : `${count}${count % 100 >= 20 || (count % 100 === 0) ? ' de' : ''} lucrări găsite`}
        </p>
        {words.length > 0 && (
          <button className="button plain" onClick={() => setFind('')} type="button">
            Arată toată lista
          </button>
        )}
      </div>
      <ul className="jump">
        {shown
          .filter((g) => g.rows.length > 0)
          .map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>
                {g.title} <span className="nb">({g.rows.length})</span>
              </a>
            </li>
          ))}
      </ul>
      {shown.map((g) => (
        <section hidden={g.rows.length === 0} id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          <ol className="works">
            {g.rows.map(({ work, n }) => (
              <li key={n} value={n}>
                <span className="n" aria-hidden="true">
                  {n}
                </span>
                <div>
                  <b>{work.what}</b>
                  {work.where && <span>{work.where}</span>}
                </div>
                <div className="who">
                  {work.who && (
                    <>
                      <span className="sr">Beneficiar: </span>
                      {work.who}
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  )
}
