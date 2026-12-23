import Link from 'next/link'
import React from 'react'
import { getCategories, getProjects, projectHref } from '@/data/site'
import type { Project } from '@/types'
import { Gallery } from './Gallery'
import { Paragraphs } from './Md'
import { PageHead } from './PageHead'

/** The first picture beside the figures and the text, then every other picture and drawing. */
export async function ProjectPage({ project: p }: { project: Project }) {
  const [all, categories] = await Promise.all([getProjects(), getCategories()])
  const own = categories.find((c) => c.slug === p.category)
  if (!own) throw new Error(`content/projects: no category "${p.category}"`)
  const next = all[(all.findIndex((o) => o.id === p.id) + 1) % all.length]!
  const [first, ...rest] = p.images
  return (
    <>
      <PageHead
        parents={[
          { label: 'Proiecte', href: '/proiecte' },
          { label: own.label, href: `/proiecte#${own.slug}` },
        ]}
        title={p.title}
      />
      <section className="wrap project">
        <div>
          <Gallery eager items={[first!]} layout="single" />
          <div className="project-facts">
            {p.facts?.map((f) => (
              <div key={f.title ?? 'date'}>
                {f.title && <h2>{f.title}</h2>}
                <dl className="facts">
                  {f.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {p.facts && (
              <p className="small">
                S subsol, D demisol, P parter, E etaj, M mansardă
              </p>
            )}
            <p className="small">
              Anul proiectului și stadiul: <span className="todo">de completat de birou</span>
            </p>
          </div>
        </div>
        <div className="stack">
          <Paragraphs text={p.text} />
        </div>
      </section>
      <section aria-label="Imagini și planșe" className="wrap last">
        <Gallery items={rest} />
        <p className="next">
          Proiectul următor: <Link href={projectHref(next)}>{next.title}</Link>
        </p>
      </section>
    </>
  )
}
