import React from 'react'
import type { ProjectPage } from '@/types'
import { FactList } from './FactList'
import { Gallery } from './Gallery'
import { A, joined } from './Md'

const townId: Record<string, string> = { Arad: 'arad', Pâncota: 'pancota', 'Sânnicolau Mare': 'sannicolau-mare' }

/** Top of a work's page: where it belongs, the title, its data and its photos. */
export const ProjectHead: React.FC<{ page: ProjectPage }> = ({ page: { hero, project: p } }) => (
  <section className="hero project-head">
    <div className="wrap">
      <nav aria-label="Sunteți aici" className="crumbs">
        <A href="/proiecte">Proiecte</A> <span aria-hidden="true">/</span> <A href={`/proiecte#${townId[p.town]}`}>{p.town}</A>
      </nav>
      <h1>{joined(hero.title)}</h1>
      <div className="project-row">
        <Gallery photos={p.photos.map((image) => ({ image }))} />
        <FactList
          items={[
            { label: 'Localitate', value: p.town },
            { label: 'Beneficiar', value: p.client },
            ...(p.area ? [{ label: 'Suprafață', value: p.area }] : []),
            { label: 'Durata execuției', value: p.duration },
          ]}
        />
      </div>
    </div>
  </section>
)

/** The next and the previous work, at the end of the page. */
export const ProjectNav: React.FC<{ prev: ProjectPage; next: ProjectPage }> = ({ prev, next }) => (
  <nav aria-label="Alte proiecte" className="wrap project-nav">
    {[
      ['Proiectul anterior', prev] as const,
      ['Proiectul următor', next] as const,
    ].map(([label, p]) => (
      <A href={`/${p.slug}`} key={label}>
        <span>{label}</span>
        <strong>{joined(`${p.project.name}, ${p.project.town}`)}</strong>
      </A>
    ))}
  </nav>
)
