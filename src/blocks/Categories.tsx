import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Materials } from '@/types'
import { Section, type SectionProps } from './Section'

/** The 16 categories, in the company's order. `full` adds the picture and what each one holds; `search` a field that opens /produse. */
export async function Categories({ full, search, ...section }: SectionProps & { full?: boolean; search?: boolean }) {
  const { items } = await getGlobal<Materials>('materials')
  return (
    <Section {...section}>
      {search && (
        <form action="/produse" className="search" role="search">
          <label htmlFor="cauta-acasa">Căutați un produs</label>
          <div>
            <input autoComplete="off" id="cauta-acasa" name="q" placeholder="de exemplu: autonivelantă" type="search" />
            <button className="btn" type="submit">
              Căutați
            </button>
          </div>
        </form>
      )}
      <ul className={full ? 'cats cats-full' : 'cats'}>
        {items.map((m) => (
          <li className={full && m.image ? 'cat-pic' : undefined} id={full ? m.id : undefined} key={m.id}>
            {full && m.image && <Picture media={m.image} />}
            <div>
              <h3>{full && !m.own ? m.title : <A href={m.href}>{m.title}</A>}</h3>
              {full && (
                <p>
                  <Md>{m.text}</Md>
                  {!m.own && !m.text.includes('](') && ' Întrebați la telefon ce este în stoc.'}
                </p>
              )}
              {!full && <p>{joined(m.text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'))}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
