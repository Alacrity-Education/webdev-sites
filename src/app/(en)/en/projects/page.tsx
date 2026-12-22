import React from 'react'
import { Status } from '@/site/components/Status'
import { Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { projects } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/en/projects', 'ACDB projects', 'ACDB’s projects for threatened species and habitats in Romania.', 'en')

export default async function Page() {
  return (
    <>
      <PageHead
        lead="Projects bring together money, materials and volunteers. They make changes on a small scale that can be repeated in many places."
        title="ACDB projects"
      />
      <div className="band">
        <div className="wrap areas">
          {(await projects()).map((p) => (
            <section id={p.slug} key={p.slug}>
              <Pic className="shot" lang="en" photo={p.photo} sizes="(min-width: 900px) 22rem, 100vw" />
              <div className="prose">
                <h2>{p.en.title}</h2>
                <p>{p.en.summary}</p>
                <Facts
                  rows={[
                    [
                      'Period',
                      p.en.period ? (
                        <>
                          {p.en.period} <Status end={p.end} lang="en" start={p.start} /> {!p.start && <Todo lang="en">start date</Todo>}
                        </>
                      ) : (
                        <Todo lang="en">project period</Todo>
                      ),
                    ],
                    ...(p.en.funder || !p.funder
                      ? ([['Funding', p.en.funder ?? <Todo lang="en">the funder</Todo>]] as [string, React.ReactNode][])
                      : []),
                  ]}
                />
                <p>
                  <a href={`/proiecte/${p.slug}`} hrefLang="ro">
                    Full description, in Romanian<span className="vh">: {p.en.title}</span>
                  </a>
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
