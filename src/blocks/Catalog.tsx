import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Group } from '@/types'
import { Section, type SectionProps } from './Section'

/** The six groups of the catalogue: lists of links on the home page, tiles with a photo on /produse. */
export async function Catalog({ tiles, ...head }: SectionProps & { tiles?: boolean }) {
  const { groups } = await getGlobal<{ groups: Group[] }>('catalog')
  if (!tiles)
    return (
      <Section {...head}>
        <ul className="groups">
          {groups.map((g) => (
            <li key={g.id}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/produse/${i.slug}`}>{joined(i.label)}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
    )
  return (
    <>
      {groups.map((g) => (
        <Section id={g.id} key={g.id} title={g.title}>
          <ul className="tiles">
            {g.items.map((i) => (
              <li key={i.slug}>
                <Link href={`/produse/${i.slug}`}>
                  <span className="tile-photo">{i.image && <Picture media={{ ...i.image, alt: '' }} />}</span>
                  <strong>{joined(i.label)}</strong>
                  <span>{joined(i.what)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  )
}
