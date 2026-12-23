import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { id: string; name: string; items: string[] }

/** The groups of products (content/globals/products.json): `short` for the home page, full lists with their #id elsewhere. */
export const Products = async ({ short, note, actions, ...section }: SectionProps & { short?: boolean; note?: string; actions?: Action[] }) => {
  const { groups } = await getGlobal<{ groups: Group[] }>('products')
  return (
    <Section {...section}>
      {short ? (
        <ul className="group-links">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`/produse#${g.id}`}>{joined(g.name)}</a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="groups">
          {groups.map((g) => (
            <section id={g.id} key={g.id}>
              <h2>{joined(g.name)}</h2>
              <ul className="plain">
                {g.items.map((i) => (
                  <li key={i}>{joined(i)}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
