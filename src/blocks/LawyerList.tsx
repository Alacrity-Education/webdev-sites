'use client'
import React, { useState } from 'react'
import { joined } from '@/components/Md'
import type { Lawyer } from '@/types'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const date = (ymd: string) => ymd.split('-').reverse().join('.')

/** Rows of a register. With `search`, a field for the name and a list of towns; without
 *  JavaScript every row stays visible. */
export const LawyerList: React.FC<{ list: Lawyer[]; search?: boolean }> = ({ list, search }) => {
  const [text, setText] = useState('')
  const [town, setTown] = useState('')
  const words = plain(text).split(/[\s-]+/).filter(Boolean)
  const shown = list.filter((l) => (!town || l.town === town) && words.every((w) => plain(l.name).includes(w)))
  const towns = [...new Set(list.map((l) => l.town))].sort((a, b) => a.localeCompare(b, 'ro'))
  const full = list.some((l) => l.since)
  return (
    <>
      {search && (
        <form className="search" onSubmit={(e) => e.preventDefault()} role="search">
          <label>
            Nume
            <input autoComplete="off" onChange={(e) => setText(e.target.value)} type="search" value={text} />
          </label>
          <label>
            Localitate
            <select onChange={(e) => setTown(e.target.value)} value={town}>
              <option value="">Toate localitățile</option>
              {towns.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <p aria-live="polite">
            {shown.length === 1 ? '1 avocat' : `${shown.length} ${shown.length % 100 === 0 || shown.length % 100 > 19 ? 'de ' : ''}avocați`}
          </p>
        </form>
      )}
      {shown.length > 0 ? (
        <table className={full ? 'lawyers' : 'lawyers lawyers-short'}>
          <thead>
            <tr>
              <th scope="col">Nume</th>
              <th scope="col">Localitate</th>
              {full && <th scope="col">Înscris în barou</th>}
              {full && <th scope="col">Telefon</th>}
            </tr>
          </thead>
          <tbody>
            {shown.map((l) => (
              <tr key={l.name}>
                <th scope="row">{joined(l.name)}</th>
                <td>{l.town}</td>
                {full && (
                  <td>
                    <span className="only-phone">înscris în barou la </span>
                    {l.since && date(l.since)}
                  </td>
                )}
                {full && (
                  <td>
                    {l.phones?.length
                      ? l.phones.map((p) => (
                          <a href={`tel:+4${p.replace(/\s/g, '')}`} key={p}>
                            {joined(p)}
                          </a>
                        ))
                      : 'vezi lista oficială'}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Niciun avocat din listă nu corespunde căutării.</p>
      )}
    </>
  )
}
