import React from 'react'

import { getProjects, type ProjectData } from '@/components/site/content'
import { A, Buttons, List, nb, Section } from '@/components/site/ui'

export const ProjectList: React.FC = async () => (
  <Section>
    <ul className="project-list">
      {(await getProjects()).map((p) => (
        <li key={p.href}>
          <p className="project-list__years">{nb(p.years)}</p>
          <div>
            <h2>
              <A href={p.href}>{nb(p.title)}</A>
            </h2>
            <p>{nb(p.summary)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** One project: facts, goals, results, then the next project in the list. */
export const Project: React.FC<ProjectData & { slug: string }> = async (p) => {
  const all = await getProjects()
  const next = all[(all.findIndex((x) => x.href === `/${p.slug}`) + 1) % all.length]!
  return (
    <section className="section">
      <div className="wrap project">
        <dl className="facts">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{nb(f.value)}</dd>
            </div>
          ))}
        </dl>
        <div className="prose">
          <h2 className="heading">{p.goalsTitle ?? 'Obiective'}</h2>
          <List items={p.goals} />
          <h2 className="heading">{p.resultsTitle ?? 'Rezultate'}</h2>
          {p.results.length ? <List items={p.results} /> : null}
          {p.note && <p className="missing">{nb(p.note)}</p>}
          <Buttons links={p.links} line />
          <p className="project__next">
            Proiectul următor: <A href={next.href}>{nb(next.title)}</A>
            <br />
            <A href="/proiecte">Toate proiectele</A>
          </p>
        </div>
      </div>
    </section>
  )
}
