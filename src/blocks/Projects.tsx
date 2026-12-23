import Link from 'next/link'
import React from 'react'
import { A, Buttons, Md } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getGlobal, getProjects } from '@/data/site'
import type { Action, Work } from '@/types'
import { Section, type SectionProps } from './Section'

/** Project cards. `only` picks projects by id; without it, all of them. */
export const Projects: React.FC<
  SectionProps & { only?: number[]; wide?: boolean; actions?: Action[] }
> = async ({ only, wide, actions, ...section }) => {
  const list = (await getProjects()).filter((p) => !only || only.includes(p.id))
  const Title = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className={wide ? 'cards cards-wide' : 'cards'}>
        {list.map((p) => (
          <li key={p.id}>
            <Link className="card" href={`/proiecte/${p.slug}`}>
              <span className={p.drawingCover ? 'card-photo card-drawing' : 'card-photo'}>
                <Photo media={p.cover} />
              </span>
              <Title>{p.title}</Title>
              <p className="card-place">{[p.place, p.years].filter(Boolean).join(', ')}</p>
              <p>{p.card}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}

/** Names of works in large type, for the home page. */
export const Ledger: React.FC<SectionProps & { items: string[]; link: Action }> = ({
  items,
  link,
  ...section
}) => (
  <Section {...section}>
    <ul className="ledger">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
    <p className="ledger-more">
      <A href={link.href}>{link.label}</A>
    </p>
  </Section>
)

const slugOf = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** The whole list of works, grouped by kind of building (content/globals/works.json). */
export const Works: React.FC<SectionProps> = async (section) => {
  const { groups } = await getGlobal<{ groups: { title: string; items: Work[] }[] }>('works')
  return (
    <Section {...section}>
      {groups.map((g) => (
        <div className="works" id={slugOf(g.title)} key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.items.map((w) => (
              <li key={w.name}>
                <div>
                  <p className="work-name">{w.href ? <A href={w.href}>{w.name}</A> : w.name}</p>
                  {w.note && (
                    <p>
                      <Md>{w.note}</Md>
                    </p>
                  )}
                </div>
                {w.year && <p className="work-year">{w.year}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
