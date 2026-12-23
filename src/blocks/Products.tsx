import React from 'react'
import { A, joined } from '@/components/Md'
import { ProductDrawing } from '@/components/ProductDrawing'
import { getProducts, getWorks } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Every product with its drawing. */
export async function ProductGrid(section: SectionProps) {
  return (
    <Section {...section}>
      <ul className="products">
        {(await getProducts()).map((p) => (
          <li key={p.id}>
            <A href={p.href}>
              <ProductDrawing id={p.id} />
              <h2>{p.label}</h2>
              <p>{joined(p.short)}</p>
            </A>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Works by kind of building. */
export async function Works(section: SectionProps) {
  return (
    <Section {...section}>
      <ul className="works">
        {(await getWorks()).map((g) => (
          <li key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{joined(i)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
