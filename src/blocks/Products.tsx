import React from 'react'
import { ProductGrid } from '@/components/ProductGrid'
import type { Product } from '@/types'
import { Section, type SectionProps } from './Section'

type Set = { title: string; items: Product[]; also?: string[] }

const Also: React.FC<{ names?: string[] }> = ({ names }) => (names ? <p className="also">Tot aici: {names.join(', ').toLowerCase()}</p> : null)

/** Products of one category, in one grid or in smaller sets. `also` names those without a photo. */
export const Products: React.FC<SectionProps & { items?: Product[]; sets?: Set[]; also?: string[]; wide?: boolean }> = ({
  items,
  sets,
  also,
  wide,
  ...section
}) => (
  <Section {...section}>
    {items && <ProductGrid items={items} wide={wide} />}
    <Also names={also} />
    {sets?.map((s) => (
      <div className="set" key={s.title}>
        <h3>{s.title}</h3>
        <ProductGrid items={s.items} level={4} />
        <Also names={s.also} />
      </div>
    ))}
  </Section>
)
