import Link from 'next/link'
import React from 'react'
import { Cutout } from '@/components/Cutout'
import { Md } from '@/components/Md'
import { getCatalog } from '@/data/site'
import { count } from '@/utilities/siteMetadata'
import { type Head, Section } from './Section'

type Item = { catalog: string; model: string; label: string; href: string }

/** One card per kind of product, with a model of that kind. */
export async function Categories({ items, source, ...head }: Head & { items: Item[]; source?: string }) {
  const cards = await Promise.all(items.map(async (i) => ({ ...i, data: await getCatalog(i.catalog) })))
  return (
    <Section {...head}>
      <ul className="categories">
        {cards.map(({ data, model, label, href }) => {
          const m = data.models.find((x) => x.code === model)
          if (!m) throw new Error(`content/pages: ${data.id} has no model ${model}`)
          return (
            <li key={href}>
              <Cutout alt={`${data.one} ${m.code}`} model={m} pad={0.12} />
              <h3>
                <Link href={href}>{label}</Link>
              </h3>
              <p>{count(data.models.length)}</p>
            </li>
          )
        })}
      </ul>
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
    </Section>
  )
}
