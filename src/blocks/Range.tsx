import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { getPages } from '@/data/site'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { title: string; href: string; text: string; photos: Media[] }

/** One row per product group: name, number of models in the catalogue, and a few of them. */
export const Range = async ({ items, ...section }: SectionProps & { items: Row[] }) => {
  const pages = await getPages()
  const count = (href: string) =>
    pages
      .find((p) => `/${p.slug}` === href)!
      .layout.filter((b) => b.blockType === 'models')
      .reduce((n, b) => n + (b.items as unknown[]).length, 0)
  const models = (n: number) => `${n} ${n % 100 >= 20 || (n % 100 === 0 && n > 0) ? 'de modele' : 'modele'}`
  return (
    <Section {...section}>
      <ul className="range">
        {items.map((r) => (
          <li key={r.href}>
            <div className="range-text">
              <h3>
                <Link href={r.href}>{r.title}</Link>
              </h3>
              <p className="range-count">{models(count(r.href))}</p>
              <p>{joined(r.text)}</p>
            </div>
            <div aria-hidden="true" className="range-photos">
              {r.photos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" decoding="async" height={p.height} key={p.id} loading="lazy" src={p.url} style={{ aspectRatio: `${p.width} / ${p.height}` }} width={p.width} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
