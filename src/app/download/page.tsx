import type { Metadata } from 'next'
import React from 'react'
import { Call, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Download',
  description: 'Filme cu instrucțiuni: cititorul de carduri Tacho2Safe, reglarea orei în tahograf și descărcarea tahografului digital.',
}

const films = [
  { title: 'Noul cititor de carduri și tahografe Tacho2Safe', by: 'Radu Balaban', id: 'mWs5soZKnmQ' },
  { title: 'Reglarea orei în tahograf', by: 'Daniel BadEa Cimpoeru', id: 'XqJEbHGyL1A' },
  { title: 'Echipamentul DLK Pro: descărcarea tahografului digital', by: 'Tachonan Service SRL, Oradea', id: '0OeSrxctu2k' },
]

export default function Download() {
  return (
    <>
      <PageHead title="Download">
        <p>Filme cu instrucțiuni pentru șoferi și firme de transport. Se deschid pe YouTube și sunt făcute de alți autori.</p>
      </PageHead>
      <section className="wrap block">
        <ul className="films">
          {films.map((f) => (
            <li key={f.id}>
              <a href={`https://www.youtube.com/watch?v=${f.id}`}>{f.title}</a>
              <span>Canal YouTube: {f.by}</span>
            </li>
          ))}
        </ul>
      </section>
      <Call>Aveți o întrebare? Sunați-ne</Call>
    </>
  )
}
