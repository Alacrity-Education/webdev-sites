import Link from 'next/link'
import React from 'react'

import { getQualifications } from '@/data/school'
import { softBreak } from '@/utilities/noBreak'
import { Actions, Section, type Action } from './shared'

/** The qualifications as one list of large links. Home page and the list page. */
export const QualificationList: React.FC<{
  title?: string
  text?: string
  links?: Action[]
}> = async ({ title, text, links }) => {
  const list = (
    <ul className="q-list">
      {(await getQualifications()).map((q) => (
        <li key={q.slug}>
          <h3>
            <Link href={`/calificari/${q.slug}`}>{softBreak(q.name)}</Link>
          </h3>
          <p>{q.summary}</p>
        </li>
      ))}
    </ul>
  )
  if (!title) return <Section>{list}</Section>
  return (
    <Section>
      <div className="split">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          <Actions links={links} quiet />
        </div>
        {list}
      </div>
    </Section>
  )
}

/** How the three years are split, one row per qualification. */
export const StudyYears: React.FC<{ id?: string; title: string; text: string }> = async ({
  id,
  title,
  text,
}) => (
  <Section id={id} title={title} text={text} wide>
    <div className="cards">
      {(await getQualifications()).map((q) => (
        <div key={q.slug} className="card">
          <div className="card-text">
            <h3 className="card-title">{softBreak(q.name)}</h3>
            <YearList years={q.years} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

export const YearList: React.FC<{ years: string[] }> = ({ years }) => (
  <dl className="years">
    {years.map((y, i) => (
      <div key={i}>
        <dt>Anul {['I', 'II', 'III'][i]}</dt>
        <dd>{y}</dd>
      </div>
    ))}
  </dl>
)
