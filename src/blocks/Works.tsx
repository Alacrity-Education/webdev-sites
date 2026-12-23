import React from 'react'
import { A, Buttons, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getWorks } from '@/data/site'
import type { Action, Work } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos in a row keep their own shape and end up equally tall, and not much taller than the file. */
const rowWidth = (photos: Work['photos']) => {
  const height = Math.min(468, ...photos.map((p) => p.height * 1.1))
  return photos.reduce((sum, p) => sum + (p.width / p.height) * height, 0)
}
const href = (w: Work) => `${w.page}#${w.slug}`

/** Every work on one page of the menu, in full. */
export async function Works({ page, ...section }: SectionProps & { page: string }) {
  const works = (await getWorks()).filter((w) => w.page === page)
  if (!works.length) throw new Error(`content/works: nothing for ${page}`)
  return (
    <Section {...section}>
      {works.map((w) => (
        <article className="work" id={w.slug} key={w.id}>
          <div className="work-text">
            <div>
              <h2>{w.title}</h2>
              <p className="work-place">{w.place}</p>
            </div>
            <div className="stack">
              <Paragraphs text={w.text} />
              <dl className="sizes">
                {w.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="work-photos" style={{ maxWidth: rowWidth(w.photos) }}>
            {w.photos.map((p) => (
              <div key={p.id} style={{ flexGrow: p.width / p.height }}>
                <Photo media={p} />
              </div>
            ))}
          </div>
        </article>
      ))}
    </Section>
  )
}

/** Works on the home page, with one photo each: the first one wide, the others in a row. */
export async function WorkCards({
  slugs,
  actions,
  ...section
}: SectionProps & { slugs: string[]; actions?: Action[] }) {
  const works = await getWorks()
  return (
    <Section {...section}>
      <ul className="work-cards">
        {slugs.map((s) => {
          const w = works.find((x) => x.slug === s)
          if (!w) throw new Error(`content/works: no work "${s}"`)
          return (
            <li key={s}>
              <Photo media={w.photos[0]!} />
              <h3>
                <A href={href(w)}>{w.title}</A>
              </h3>
              <p>{w.size}</p>
            </li>
          )
        })}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}

/** All works as a list: name, technology, size. */
export async function WorkIndex(section: SectionProps) {
  return (
    <Section {...section}>
      <ul className="work-index">
        {(await getWorks()).map((w) => (
          <li key={w.id}>
            <h3>
              <A href={href(w)}>{w.title}</A>
            </h3>
            <p>{w.technology}</p>
            <p>{w.size}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
