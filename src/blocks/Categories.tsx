import React from 'react'
import { Art } from '@/components/Art'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Category } from '@/types'
import { Section, type SectionProps } from './Section'

/** Front page: the catalogue categories that list products, each with its drawing. */
export async function Categories({ more, ...section }: SectionProps & { more: string }) {
  const { items } = await getGlobal<{ items: Category[] }>('catalog')
  return (
    <Section {...section}>
      <ul className="categories">
        {items.filter((c) => c.art).map((c) => (
          <li key={c.id}>
            <Art name={c.art!} />
            <h3>
              <A href={`/produse#${c.id}`}>{joined(c.title)}</A>
            </h3>
            <p>{joined(c.short)}</p>
          </li>
        ))}
      </ul>
      <p>
        <Md>{more}</Md>
      </p>
    </Section>
  )
}
