import Link from 'next/link'
import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { CATEGORIES, getProjects, KINDS } from '@/data/site'
import type { Project } from '@/types'
import { A, joined, Paragraphs } from './Md'
import { PageHead } from './PageHead'
import { Photos } from './Photos'
import { ProjectCards } from './ProjectCards'

/** Data sheet and text beside each other, then the pictures, then other projects of the same kind. */
export async function ProjectPage({ project: p }: { project: Project }) {
  const all = await getProjects()
  const kind = KINDS.find((k) => k.in(p))!
  const categories = CATEGORIES.filter((c) => c.in(p))
  const same = (o: Project) => o.categories.some((c) => p.categories.includes(c))
  const others = all
    .filter((o) => o.id !== p.id && kind.in(o))
    .sort((a, b) => Number(same(b)) - Number(same(a)))
    .slice(0, 3)
  const facts: [string, React.ReactNode][] = [
    ...(categories.length
      ? ([
          [
            'Categorie',
            categories.map((c, i) => (
              <React.Fragment key={c.href}>
                {i > 0 && ', '}
                <Link href={c.href}>{c.label.toLowerCase()}</Link>
              </React.Fragment>
            )),
          ],
        ] as [string, React.ReactNode][])
      : []),
    ...(p.program ? ([['Program', p.program]] as [string, React.ReactNode][]) : []),
    ['Suprafață', p.area],
    ['An', p.year],
    ['Adresă', p.place],
    ['Client', p.client],
    ['Stadiu', p.status],
    ...(p.partners ? ([['Colaborare', p.partners]] as [string, React.ReactNode][]) : []),
  ]
  return (
    <>
      <PageHead title={p.title} parents={[{ label: 'Proiecte', href: '/proiecte' }, { label: kind.label, href: kind.href }]} />
      <section className="wrap project">
        <div className="project-text">
          {p.text.length > 0 ? <Paragraphs text={p.text} /> : <p>Studioul publică pentru acest proiect doar datele tehnice și imaginile de mai jos.</p>}
          {p.note && <p className="source">{joined(p.note)}</p>}
          {p.images.length === 1 && <Photos images={p.images} />}
        </div>
        <div>
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="source">
            Date și stadiu așa cum apar în <A href={p.source}>{joined('fișa proiectului de pe site-ul studioului')}</A>.
          </p>
        </div>
      </section>
      {p.images.length > 1 && (
        <section aria-label="Imagini" className="wrap gallery">
          <Photos images={p.images} />
        </section>
      )}
      {others.length > 0 && (
        <section className="band pale">
          <div className="wrap">
            <div className="section-head">
              <h2>{p.kind === 'concursuri' ? 'Alt concurs' : 'Alte proiecte'}</h2>
            </div>
            <ProjectCards heading="h3" projects={others} />
          </div>
        </section>
      )}
      <ContactBand />
    </>
  )
}
