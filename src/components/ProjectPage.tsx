import Link from 'next/link'
import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { getCategories, getProjects, projectHref } from '@/data/site'
import type { Project } from '@/types'
import { A, Paragraphs } from './Md'
import { PageHead } from './PageHead'
import { Wall } from './Wall'

/** What the office publishes about a project, then every picture of it, then the way to the next one. */
export async function ProjectPage({ project: p }: { project: Project }) {
  const [all, categories] = await Promise.all([getProjects(), getCategories()])
  const own = categories.filter((c) => p.categories.includes(c.slug))
  const withPage = all.filter((o) => o.slug)
  const next = withPage[(withPage.findIndex((o) => o.id === p.id) + 1) % withPage.length]!
  return (
    <>
      <PageHead
        parents={[
          { label: 'Our Projects', href: '/projects' },
          { label: own[0]!.label, href: `/projects#${own[0]!.slug}` },
        ]}
        title={p.title}
      />
      <section className="wrap project">
        <div className="stack project-text">
          <Paragraphs text={p.text} />
        </div>
        <dl className="facts">
          <div>
            <dt>Work</dt>
            <dd>{p.kind}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>
              {own.map((c, i) => (
                <React.Fragment key={c.slug}>
                  {i > 0 && ', '}
                  <Link href={`/projects#${c.slug}`}>{c.label}</Link>
                </React.Fragment>
              ))}
            </dd>
          </div>
          <div>
            <dt>Year, area, client</dt>
            <dd>
              <span className="todo">To be supplied by the office</span>
            </dd>
          </div>
          <div>
            <dt>Published as</dt>
            <dd>
              “{p.published}”, <A href={p.source}>official website</A>
            </dd>
          </div>
        </dl>
      </section>
      <section aria-label="Pictures" className="wrap gallery">
        <Wall
          items={p.images.map((media) => ({ media }))}
          size={p.images.length < 4 ? 'large' : undefined}
        />
        <p className="next">
          Next project: <Link href={projectHref(next)!}>{next.title}</Link>
        </p>
      </section>
      <ContactBand />
    </>
  )
}
