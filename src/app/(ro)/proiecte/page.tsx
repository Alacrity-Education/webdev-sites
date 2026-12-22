import React from 'react'
import { ProjectList } from '@/site/components/ProjectList'
import { Card, PageHead } from '@/site/components/ui'
import { projects } from '@/site/content'
import { CENTRE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/proiecte', 'Proiecte ACDB', 'Proiectele ACDB pentru specii și habitate amenințate, în desfășurare și încheiate.')

export default async function Page() {
  const items = (await projects()).map((p) => ({
    slug: p.slug,
    start: p.start,
    end: p.end,
    node: <Card href={`/proiecte/${p.slug}`} photo={p.photo} sub={p.period} text={p.summary} title={p.title} />,
  }))
  return (
    <>
      <PageHead
        lead="Prin proiecte mobilizăm resurse financiare, materiale și voluntari. Așa reușim schimbări la scară mică, dar care pot fi repetate în multe locuri."
        title="Proiecte ACDB"
      >
        <p>
          <a href={CENTRE}>Centrul pentru Reabilitarea Faunei Sălbatice</a> are pagina lui.
        </p>
      </PageHead>
      <div className="band">
        <div className="wrap">
          <ProjectList
            items={items}
            titles={{
              on: { title: 'În desfășurare' },
              off: { title: 'Încheiate' },
              none: { title: 'Alte proiecte', text: 'Perioada acestor proiecte nu este publicată pe site-⁠ul ACDB.' },
            }}
          />
        </div>
      </div>
    </>
  )
}
