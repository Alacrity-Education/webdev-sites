import Link from 'next/link'
import React from 'react'
import { Buttons } from '@/components/Md'
import { getProjects, getSeries } from '@/data/site'
import type { Action, Colour, Project } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'
import { Section, type SectionProps } from './Section'

/** One colour sample, linked from the company's palette. */
export const Swatch: React.FC<{ colour: Colour; href?: string; note?: string; small?: boolean }> = ({ colour, href, note, small }) => {
  const body = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" decoding="async" height={458} loading="lazy" src={`${OFFICIAL_URL}userfiles/culori/${colour.image}`} width={466} />
      <span>
        {colour.name}
        {note && <small>{note}</small>}
      </span>
    </>
  )
  const cls = small ? 'swatch swatch-small' : 'swatch'
  return href ? (
    <Link className={cls} href={href}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

const inWorks = (n: number) => (n === 1 ? 'într-o lucrare' : `în ${n} lucrări`)
const usedIn = (c: Colour, projects: Project[]) => projects.filter((p) => p.colours.includes(c.id))

/** Home: the colours that appear in finished works. */
export const ColourRow = async ({ actions, ...section }: SectionProps & { actions?: Action[] }) => {
  const [series, projects] = await Promise.all([getSeries(), getProjects()])
  const used = series
    .flatMap((s) => s.colours)
    .map((c) => ({ c, n: usedIn(c, projects).length }))
    .filter((x) => x.n)
    .sort((a, b) => b.n - a.n)
  return (
    <Section {...section}>
      <ul className="swatches swatches-row">
        {used.map(({ c, n }) => (
          <li key={c.id}>
            <Swatch colour={c} href={`/materiale/culori#${c.id}`} note={inWorks(n)} />
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}

/** The whole palette: first the colours seen in finished works, then every series. */
export const Palette = async ({ source }: { source: string }) => {
  const [series, projects] = await Promise.all([getSeries(), getProjects()])
  const used = series
    .flatMap((s) => s.colours)
    .map((c) => ({ c, list: usedIn(c, projects) }))
    .filter((x) => x.list.length)
    .sort((a, b) => b.list.length - a.list.length)
  return (
    <>
      <Section title="Culori văzute în lucrări">
        <ul className="used">
          {used.map(({ c, list }) => (
            <li id={c.id} key={c.id}>
              <Swatch colour={c} />
              <ul>
                {list.map((p) => (
                  <li key={p.id}>
                    <Link href={`/proiecte/${p.slug}`}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <Section text={source} title="Tot paletarul, pe serii" tone="rule">
        {series.map((s) => (
          <section className="series" key={s.id}>
            <h3>{s.name}</h3>
            <ul className="swatches">
              {s.colours.map((c) => (
                <li key={c.id}>
                  <Swatch colour={c} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Section>
    </>
  )
}
