import React from 'react'
import { getProducts } from '@/data/site'
import type { Action } from '@/types'
import { CATS, catHref } from '@/utilities/labels'
import { Section, type SectionProps } from './Section'

/** The equipment categories, each with the photo of one of its products (`photos`: category → product id). */
export async function Categories({ photos, last, ...section }: SectionProps & { photos: Record<string, string>; last?: Action }) {
  const all = await getProducts()
  return (
    <Section {...section}>
      <ul className="cats">
        {CATS.map((c) => {
          const p = all.find((x) => x.id === photos[c.id])
          if (!p?.image) throw new Error(`content/pages: no photo for category "${c.id}"`)
          return (
            <li key={c.id}>
              <a href={catHref(section.lang, c.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" decoding="async" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
                <span>{c[section.lang]}</span>
              </a>
            </li>
          )
        })}
        {last && (
          <li>
            <a className="cats-last" href={last.href}>
              {last.label}
            </a>
          </li>
        )}
      </ul>
    </Section>
  )
}
