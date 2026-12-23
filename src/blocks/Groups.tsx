import Link from 'next/link'
import React from 'react'
import type { Media } from '@/types'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

type Item = { title: string; menu: string; text: string; href: string; image?: Media }
type Group = { id: string; title: string; text: string; image: Media; items: Item[] }

/** Front page: the parts of a building, each with links to its applications. */
export const Groups: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <ul className="groups">
      {groups.map((g) => (
        <li key={g.id}>
          <Picture media={{ ...g.image, alt: '' }} />
          <h3>
            <Link href={`/aplicatii#${g.id}`}>{g.title}</Link>
          </h3>
          <ul>
            {g.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href}>{joined(i.menu)}</Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)

/** "Aplicații": every application under its part of the building, with its drawing. */
export const Catalog: React.FC<{ groups: Group[] }> = ({ groups }) => (
  <>
    {groups.map((g) => (
      <Section id={g.id} intro={[g.text]} key={g.id} title={g.title}>
        <ul className="catalog">
          {g.items.map((i) => (
            <li className="card" key={i.href}>
              {i.image && <Picture media={i.image} />}
              <div>
                <h3>
                  <Link href={i.href}>{joined(i.title)}</Link>
                </h3>
                <p>{joined(i.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    ))}
  </>
)
