import Link from 'next/link'
import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { getClasses } from '@/data/school'
import { noBreak } from '@/utilities/noBreak'
import { Actions, Section, type Action } from './shared'

/** What the entrance test asks for, class by class (from content/classes/). */
export const Tests: React.FC<{ id?: string; title: string; text: string; note?: string }> = async ({
  id,
  title,
  text,
  note,
}) => {
  const classes = await getClasses()
  const tested = classes.filter((c) => c.test.length)
  const untested = classes.filter((c) => !c.test.length)
  return (
    <Section id={id} title={title} text={text}>
      <div className="tests">
        {tested.map((c) => (
          <details key={c.slug} name="proba">
            <summary>
              <span>{c.name}</span>
              <span className="meta">{c.when}</span>
            </summary>
            <ul className="ticks">
              {c.test.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link href={`/clase/${c.slug}`}>Vezi clasa</Link>
          </details>
        ))}
      </div>
      <p className="meta tests-note">
        {untested.map((c) => noBreak(c.name)).join('; ')}: nu apar în programarea probelor din 2026.
        Întreabă secretariatul dacă primesc cursanți noi.
        {note && <> {note}</>}
      </p>
    </Section>
  )
}

/** A photograph beside a few examples of test tasks. Home page. */
export const TestTeaser: React.FC<{
  title: string
  text: string
  examples: { name: string; text: string }[]
  image: PhotoDoc
  links?: Action[]
}> = ({ title, text, examples, image, links }) => (
  <Section title={title} text={text}>
    <div className="halves">
      <div>
        <dl className="examples">
          {examples.map((e) => (
            <div key={e.name}>
              <dt>{e.name}</dt>
              <dd>{e.text}</dd>
            </div>
          ))}
        </dl>
        <Actions links={links} />
      </div>
      <Photo media={image} sizes="(min-width: 64rem) 37rem, 100vw" />
    </div>
  </Section>
)
