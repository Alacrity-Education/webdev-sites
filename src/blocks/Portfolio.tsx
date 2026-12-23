import Link from 'next/link'
import React from 'react'
import { Cards } from '@/components/Cards'
import { Gallery } from '@/components/Gallery'
import { Md } from '@/components/Md'
import { getCategories, getProjects, pickProjects } from '@/data/site'
import type { Action } from '@/types'

/** The office's two groups: architecture with its projects, urbanism with a way to its own page. */
export async function Portfolio({
  urbanism,
}: {
  urbanism: { title: string; text: string; items: (Action & { text: string })[] }
}) {
  const [all, categories] = await Promise.all([getProjects(), getCategories()])
  return (
    <>
      <section className="wrap part">
        <h2>Arhitectură</h2>
        {categories.map((c) => (
          <div className="category" id={c.slug} key={c.slug}>
            <h3>{c.label}</h3>
            {c.text && (
              <p>
                <Md>{c.text}</Md>
              </p>
            )}
            {c.projects && <Cards level="h4" projects={pickProjects(all, c.projects)} />}
            {c.pictures && <Gallery items={c.pictures} layout="single" />}
            {c.missing && (
              <p className="small">
                <span className="todo">{c.missing}</span>
              </p>
            )}
          </div>
        ))}
      </section>
      <section className="pale part" id="urbanism">
        <div className="wrap">
          <h2>{urbanism.title}</h2>
          <p className="part-text">{urbanism.text}</p>
          <ul className="services">
            {urbanism.items.map((i) => (
              <li key={i.href}>
                <h3>
                  <Link href={i.href}>{i.label}</Link>
                </h3>
                <p>{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
