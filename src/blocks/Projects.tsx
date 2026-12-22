import Link from 'next/link'
import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Wall, type WallItem } from '@/components/Wall'
import { getCategories, getProjects, projectHref } from '@/data/site'
import type { Action, Media, Project } from '@/types'
import { Section, type SectionProps } from './Section'

const item = (p: Project, media?: Media): WallItem => ({
  media: media ?? p.images[0]!,
  title: p.title,
  note: p.kind,
  href: projectHref(p),
})

/** Chosen projects, by id. */
export async function Selected({
  ids,
  actions,
  ...section
}: SectionProps & { ids: number[]; actions?: Action[] }) {
  const all = await getProjects()
  return (
    <Section {...section}>
      <Wall
        items={ids.map((id) => {
          const p = all.find((x) => x.id === id)
          if (!p) throw new Error(`content/pages: no project ${id}`)
          return item(p)
        })}
        size="home"
      />
      <Buttons actions={actions} />
    </Section>
  )
}

/** The whole portfolio: a short index, one picture the office shows on its front page and in no
 * category, then one section for each category of the menu. */
export async function Portfolio({ lead }: { lead: number }) {
  const [all, categories] = await Promise.all([getProjects(), getCategories()])
  return (
    <>
      <nav aria-label="Projects by Categories" className="wrap index">
        <ul>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`#${c.slug}`}>{c.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="wrap lead-picture">
        <Wall items={all.filter((p) => p.id === lead).map((p) => item(p))} />
      </div>
      {categories.map((c) => (
        <section className="wrap category" id={c.slug} key={c.slug}>
          <div className="category-head">
            <h2>{c.label}</h2>
            {c.text && (
              <p>
                <Md>{c.text}</Md>
              </p>
            )}
            {c.note && (
              <p>
                <span className="todo">{c.note}</span>
              </p>
            )}
          </div>
          <Wall
            size={(c.projects ?? c.photos ?? []).length === 4 ? undefined : 'small'}
            items={[
              ...(c.projects ?? []).map(({ id, picture }) => {
                const p = all.find((x) => x.id === id)
                if (!p) throw new Error(`content/globals/categories.json: no project ${id}`)
                return item(p, p.images[picture ?? 0])
              }),
              ...(c.photos ?? []).map(({ media, title }) => ({ media, title })),
            ]}
          />
        </section>
      ))}
    </>
  )
}
