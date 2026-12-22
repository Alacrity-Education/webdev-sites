import Link from 'next/link'
import React from 'react'
import { Md, joined } from '@/components/Md'
import { PhoneIcon } from '@/components/Phone'
import { getDomains, getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'
import { CourseFinder } from './CourseFinder'
import { Missing, Section, type SectionProps, Source } from './Section'

/** Front page: the fields, each with the names of its courses. */
export const CourseIndex: React.FC<SectionProps & { source?: string }> = async ({ source, ...section }) => (
  <Section {...section}>
    <ul className="index">
      {(await getDomains()).map((d) => (
        <li key={d.id}>
          <h3>
            <Link href={`/cursuri#${d.id}`}>{joined(d.title)}</Link>
          </h3>
          <p>{joined(d.courses.map((c) => c.name).join(', '))}</p>
        </li>
      ))}
    </ul>
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </Section>
)

/** The whole list with a search box, beside the way to enrol. */
export const Courses: React.FC<{ missing: string; source: string }> = async ({ missing, source }) => {
  const [domains, { contact }] = await Promise.all([getDomains(), getFirm()])
  return (
    <Section>
      <div className="courses">
        <aside className="enrol">
          <h2>Vreți să vă înscrieți?</h2>
          <p>Sunați și întrebați când începe următoarea grupă, cât durează și cât costă.</p>
          <p className="enrol-phones">
            {[contact.phone, contact.phone2].map((p) => (
              <a href={tel(p)} key={p}>
                <PhoneIcon />
                <span className="sr">Sunați la </span>
                {p}
              </a>
            ))}
          </p>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </aside>
        <div className="courses-list">
          <CourseFinder domains={domains} />
          <Source>
            <Md>{source}</Md>
          </Source>
          <div className="after">
            <Missing>
              <Md>{missing}</Md>
            </Missing>
          </div>
        </div>
      </div>
    </Section>
  )
}

/** One flat blue band: no start dates are published, so call. */
export const AskFirst: React.FC<{ title: string; text: string }> = async ({ title, text }) => {
  const { contact } = await getFirm()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <p className="ask-phones">
          {[contact.phone, contact.phone2].map((p) => (
            <a href={tel(p)} key={p}>
              <span className="sr">Sunați la </span>
              {p}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}
