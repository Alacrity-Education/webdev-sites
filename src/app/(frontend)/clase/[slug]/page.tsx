import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Closing } from '@/blocks/School/Contact'
import { PageHead } from '@/blocks/School/PageHead'
import { SmartLink, Todo } from '@/blocks/School/shared'
import { PageTransition } from '@/components/PageTransition'
import { Photo } from '@/components/Photo'
import { getClasses } from '@/data/school'
import { generateMeta } from '@/utilities/generateMeta'
import { noBreak } from '@/utilities/noBreak'

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getClasses()).map(({ slug }) => ({ slug }))
}

const find = async (slug: string) => {
  const classes = await getClasses()
  const index = classes.findIndex((c) => c.slug === slug)
  if (index < 0) notFound()
  const at = (i: number) => classes[(i + classes.length) % classes.length]!
  return { c: at(index), prev: at(index - 1), next: at(index + 1), total: classes.length }
}

export default async function ClassPage({ params }: Args) {
  const { slug } = await params
  const { c, prev, next, total } = await find(slug)
  const [main, ...others] = c.images

  return (
    <PageTransition key={slug}>
      <article className="page class-page">
        <PageHead
          title={noBreak(c.name)}
          lead={noBreak(c.summary)}
          image={main}
          crumbs={
            <>
              <Link href="/clase">Specializări</Link> <span aria-hidden="true">/</span> {c.group}
            </>
          }
        >
          <dl className="facts">
            <div>
              <dt>{c.teachers.length > 1 ? 'Profesori' : 'Profesor'}</dt>
              <dd>{c.teachers.length ? c.teachers.join(', ') : 'De confirmat la secretariat'}</dd>
            </div>
            {c.ages && (
              <div>
                <dt>Pentru cine</dt>
                <dd>{noBreak(c.ages)}</dd>
              </div>
            )}
            <div>
              <dt>Taxa de frecvență</dt>
              <dd>1000 de lei pe an</dd>
            </div>
          </dl>
        </PageHead>

        <div className="wrap class-body section">
          <div>
            <h2>Ce faci la clasă</h2>
            <div className="prose-text">
              {c.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            {c.parts && (
              <div className="parts">
                {c.parts.map((part) => (
                  <section key={part.title}>
                    <h3>{part.title}</h3>
                    {part.text && <p>{part.text}</p>}
                    {part.items && (
                      <ul className="ticks">
                        {part.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            )}
            {c.todo && <Todo>{noBreak(c.todo)}</Todo>}
            {!c.teachers.length && (
              <Todo>
                {noBreak('numele profesorului. Site-ul oficial nu îl publică în acest moment.')}
              </Todo>
            )}
            {c.quote && (
              <blockquote>
                <p>„{c.quote.text}”</p>
                <footer>{c.quote.by}</footer>
              </blockquote>
            )}
          </div>

          <aside className="card" aria-labelledby="proba">
            <div className="card-text">
              <h2 id="proba" className="card-title">
                Proba de aptitudini
              </h2>
              {c.test.length ? (
                <>
                  <ul className="ticks">
                    {c.test.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p>
                    Ultima probă a fost pe {c.when}. Data următoare nu a fost anunțată; criteriile
                    sunt cele publicate în 2026.
                  </p>
                </>
              ) : (
                <p>
                  Clasa nu apare în programarea probelor din septembrie 2026. Sună la secretariat ca
                  să afli dacă primește cursanți noi și ce probă se dă.
                </p>
              )}
              <div className="actions">
                <Link href="/inscriere" className="button">
                  Cum te înscrii
                </Link>
                <a href="tel:+40232436023" className="button button-quiet">
                  0232 436 023
                </a>
              </div>
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <div className={others.length > 1 ? 'wrap halves' : 'wrap class-photo'}>
            {others.map((p) => (
              <Photo key={p.id} media={p} sizes={others.length > 1 ? '50vw' : '100vw'} />
            ))}
          </div>
        )}

        <nav className="wrap pager" aria-label="Alte clase">
          <Link href={`/clase/${prev.slug}`} rel="prev">
            <span>Clasa anterioară</span>
            {noBreak(prev.name)}
          </Link>
          <Link href={`/clase/${next.slug}`} rel="next">
            <span>Clasa următoare</span>
            {noBreak(next.name)}
          </Link>
        </nav>
        <p className="wrap meta source">
          Sursa informațiilor:{' '}
          <SmartLink label={noBreak('pagina clasei de pe site-ul oficial')} href={c.source} />
        </p>
        <Closing
          title="Nu ești sigur ce să alegi?"
          text={`Compară toate cele ${total} specializări sau întreabă secretariatul.`}
          links={[
            { label: 'Toate specializările', href: '/clase' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </article>
    </PageTransition>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const { c } = await find(slug)
  return generateMeta({
    doc: {
      meta: {
        title: `Clasa de ${c.name.charAt(0).toLowerCase()}${c.name.slice(1)}`,
        description: `${c.summary} ${
          c.test.length
            ? 'Profesor, conținutul cursului, taxe și proba de aptitudini'
            : 'Descriere, taxă și înscriere'
        } la Școala Populară de Arte din Iași.`,
        image: c.images[0] as never,
      },
    },
    path: `/clase/${slug}`,
  })
}
