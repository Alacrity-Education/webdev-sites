'use client'
import React, { useState } from 'react'
import { A, joined } from '@/components/Md'
import type { Post } from '@/types'
import { formatDate } from '@/utilities/dates'
import { count, fold } from '@/utilities/text'

export const ArchiveList: React.FC<{ posts: Post[] }> = ({ posts }) => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const words = fold(query).split(/\s+/).filter(Boolean)
  const list = posts.filter(([date, c, title]) => {
    const text = fold(`${title} ${c} ${formatDate(date)}`)
    return (!category || c === category) && words.every((w) => text.includes(w))
  })
  const years = [...new Set(list.map(([d]) => d.slice(0, 4)))]
  return (
    <div className="archive">
      <form className="filters" onSubmit={(e) => e.preventDefault()} role="search">
        <label>
          Caută în titluri
          <input onChange={(e) => setQuery(e.target.value)} type="search" value={query} />
        </label>
        <label>
          Categoria
          <select onChange={(e) => setCategory(e.target.value)} value={category}>
            <option value="">Toate</option>
            {[...new Set(posts.map((p) => p[1]))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <p aria-live="polite">{list.length ? count(list.length, 'postare', 'postări') : 'Nicio postare găsită. Încercați un cuvânt mai scurt.'}</p>
      </form>
      {years.map((y) => (
        <section key={y}>
          <h2>{y}</h2>
          <ul className="news">
            {list
              .filter(([d]) => d.startsWith(y))
              .map(([date, c, title, id]) => (
                <li key={id}>
                  <div>
                    <time dateTime={date}>{formatDate(date)}</time>
                    <h3>
                      <A href={`https://www.cmr-ct.ro/archives/${id}`}>{joined(title)}</A>
                    </h3>
                    <p className="entry-meta">{c}</p>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
