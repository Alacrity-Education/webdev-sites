import Link from 'next/link'
import React from 'react'
import { Ask } from '@/blocks/Contact'
import { getWorks, SECTIONS, workPath } from '@/data/site'
import type { Work } from '@/types'
import { galleryUrl } from '@/utilities/siteMetadata'
import { A, Paragraphs } from './Md'
import { Photos } from './Photos'

/** One project, product or category: its text if the firm published one, then photos. */
export async function WorkPage({ work }: { work: Work }) {
  const all = await getWorks(work.section)
  const at = all.findIndex((w) => w.id === work.id)
  const { path, label } = SECTIONS[work.section]
  const near = [
    { word: 'Previous', work: all[at - 1] },
    { word: 'Next', work: all[at + 1] },
  ]
  return (
    <>
      <section className="page-head wrap">
        <p className="crumb">
          <Link href={path}>{label}</Link>
        </p>
        <h1>{work.title}</h1>
        {work.original && (
          <p className="original" lang="ro">
            {work.original}
          </p>
        )}
      </section>
      {(work.text || work.rows) && (
        <section className="wrap product-text">
          <div className="stack">
            <Paragraphs text={work.text} />
          </div>
          {work.rows && (
            <dl className="rows">
              {work.rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.text}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      )}
      <section className="band band-photos">
        <div className="wrap">
          <h2 className="sr">Photos</h2>
          <Photos images={work.photos} title={work.title} />
          {work.total > work.photos.length && (
            <p className="more">
              <A href={galleryUrl(work.id)}>{`All ${work.total} photos on mobiromantik.ro`}</A>
            </p>
          )}
          <nav aria-label="More works" className="near">
            {near.map(({ word, work: w }) =>
              w ? (
                <Link href={workPath(w)} key={word}>
                  <span>{word}</span>
                  {w.title}
                </Link>
              ) : (
                <span key={word} />
              ),
            )}
          </nav>
        </div>
      </section>
      <Ask />
    </>
  )
}
