import React from 'react'
import { projects, type Lang } from '../content'
import { OnlyCurrent } from './OnlyCurrent'
import { Card } from './ui'

export async function CurrentProjects({ lang }: { lang: Lang }) {
  const items = (await projects())
    .filter((p) => p.end)
    .map((p) => ({
      slug: p.slug,
      end: p.end!,
      node:
        lang === 'ro' ? (
          <Card href={`/proiecte/${p.slug}`} photo={p.photo} sub={p.period} text={p.summary} title={p.menu} />
        ) : (
          <Card href={`/en/projects#${p.slug}`} lang="en" photo={p.photo} sub={p.en.period} text={p.en.summary} title={p.en.menu ?? p.en.title} />
        ),
    }))
    // A static page carries only what may still be running, not every old project.
    .filter((p) => p.end >= '2026-12-22')
  return <OnlyCurrent items={items} none={lang === 'ro' ? 'Vezi proiectele încheiate în lista de proiecte.' : 'See the project list for completed projects.'} />
}
