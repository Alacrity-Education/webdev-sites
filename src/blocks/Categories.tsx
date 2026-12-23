import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Catalog, Category } from '@/types'
import { Section, type SectionProps } from './Section'

export const CategoryGrid: React.FC<{ categories: Category[]; groups?: boolean }> = ({ categories, groups }) => (
  <ul className={groups ? 'tiles tiles-groups' : 'tiles'}>
    {categories.map((k) => {
      const names = [...k.groups.flatMap((g) => g.title ?? []), ...k.also]
      return (
        <li key={k.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={200} loading="lazy" src={`/produse/${k.image}`} width={200} />
          <div>
            <h3>
              <A href={`/produse/${k.id}`}>{k.title}</A>
            </h3>
            {groups && names.length > 0 && <p>{names.join('; ')}</p>}
          </div>
        </li>
      )
    })}
  </ul>
)

/** The categories of the shop as tiles, each with one of its products. */
export async function Categories(section: SectionProps) {
  const { categories } = await getGlobal<Catalog>('catalog')
  return (
    <Section {...section}>
      <CategoryGrid categories={categories} />
    </Section>
  )
}
