'use client'
import Link from 'next/link'
import React, { useId, useState } from 'react'

import { ageRange, noBreak, years } from './text'

export type CourseRow = {
  slug: string
  name: string
  group: string
  teacher?: string
  years: number
  minAge?: number
  maxAge?: number
  summary: string
}

const fits = (c: CourseRow, age: number) => age >= (c.minAge ?? 0) && age <= (c.maxAge ?? 200)

/** Courses by group. With `finder`, an age hides nothing: it says which rows fit. */
export const CourseList: React.FC<{ rows: CourseRow[]; finder?: boolean; heading: 'h2' | 'h3' }> = ({
  rows,
  finder,
  heading: H,
}) => {
  const id = useId()
  const [text, setText] = useState('')
  const age = /^\d{1,3}$/.test(text) && Number(text) > 0 && Number(text) < 120 ? Number(text) : null
  const count = age === null ? 0 : rows.filter((c) => fits(c, age)).length
  const groups = [...new Set(rows.map((c) => c.group))]
  return (
    <>
      {finder && (
        <div className="finder">
          <label htmlFor={id}>Vârsta cursantului</label>
          <input
            autoComplete="off"
            id={id}
            inputMode="numeric"
            maxLength={3}
            onChange={(e) => setText(e.target.value.trim())}
            type="text"
            value={text}
          />
          <p aria-live="polite">
            {text && age === null && 'Scrieți vârsta în cifre, de exemplu 12.'}
            {age !== null &&
              (count === 0
                ? `Niciun curs deschis pentru ${years(age)}.`
                : count === 1
                  ? `Un curs potrivit pentru ${years(age)}.`
                  : `${count} cursuri potrivite pentru ${years(age)}.`)}
          </p>
        </div>
      )}
      <div className="course-groups">
        {groups.map((g) => (
          <section key={g}>
            <H className="group-name">{g}</H>
            <ul className="course-rows">
              {rows
                .filter((c) => c.group === g)
                .map((c) => {
                  const ok = age === null ? undefined : fits(c, age)
                  return (
                    <li data-fits={ok} key={c.slug}>
                      <div>
                        <Link href={`/cursuri/${c.slug}`}>{c.name}</Link>
                        <p>{noBreak(c.summary)}</p>
                      </div>
                      <dl>
                        <div>
                          <dt>Vârsta</dt>
                          <dd>{noBreak(ageRange(c.minAge, c.maxAge) ?? 'de completat')}</dd>
                        </div>
                        <div>
                          <dt>Durata</dt>
                          <dd>{years(c.years)}</dd>
                        </div>
                        {c.teacher && (
                          <div>
                            <dt>Profesor</dt>
                            <dd>{c.teacher}</dd>
                          </div>
                        )}
                      </dl>
                    </li>
                  )
                })}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
