import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getProjects } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Works, read from their own pages: `pick` for chosen ones, `town` for all of one town. */
export const Projects = async ({
  pick,
  town,
  actions,
  ...section
}: SectionProps & { pick?: string[]; town?: string; actions?: Action[] }) => {
  const all = await getProjects()
  const list = pick ? pick.map((s) => all.find((p) => p.slug === s)!) : all.filter((p) => p.project.town === town)
  if (!list.length || list.includes(undefined!)) throw new Error('content/pages: a "projects" block finds no page')
  return (
    <Section {...section}>
      <ul className={pick ? 'cards' : 'rows'}>
        {list.map(({ slug, project: p }) => (
          <li key={slug}>
            <A className="card" href={`/${slug}`}>
              <Picture media={p.cover} />
              <div>
                <h3>{joined(p.name)}</h3>
                {!pick && <p>{joined(p.summary)}</p>}
                <dl>
                  {pick && (
                    <div>
                      <dt>Localitate</dt>
                      <dd>{p.town}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Beneficiar</dt>
                    <dd>{p.client}</dd>
                  </div>
                  {!pick && p.area && (
                    <div>
                      <dt>Suprafață</dt>
                      <dd>{p.area}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Durata execuției</dt>
                    <dd>{p.duration}</dd>
                  </div>
                </dl>
              </div>
            </A>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
