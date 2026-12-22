import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getArticles } from '@/car/data'
import { formatDate } from '@/car/dates'
import { A, Body, Edelweiss, Photo } from '@/car/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const articleFor = async (slug: string) => (await getArticles()).find((a) => a.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }))
}

export default async function ArticlePage({ params }: Args) {
  const { slug } = await params
  const a = await articleFor(slug)
  if (!a) notFound()
  const others = (await getArticles()).filter((o) => o.slug !== slug && o.kind === a.kind).slice(0, 4)
  const list = a.kind === 'noutati' ? 'Alte noutăți' : 'Alte ghiduri'
  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <div>
            <Edelweiss />
            <h1>{a.title}</h1>
            <p className="meta">
              {a.label}, {formatDate(a.date)}
              {a.author ? `. ${a.author}` : ''}
            </p>
          </div>
        </div>
      </header>
      <div className="wrap article">
        <div>
          {a.image && (
            <figure className="article-photo">
              <Photo eager img={a.image} sizes="(min-width: 900px) 44rem, 100vw" />
              <figcaption>{a.image.credit ?? a.image.alt}</figcaption>
            </figure>
          )}
          <div className="prose">
            <Body items={a.body} />
          </div>
          {a.gallery && (
            <ul className="gallery">
              {a.gallery.map((g) => (
                <li key={g.id}>
                  <Photo img={g} sizes="(min-width: 900px) 22rem, 100vw" />
                </li>
              ))}
            </ul>
          )}
          <p className="small">
            <A href={a.source}>Articolul original, pe site-ul oficial al clubului</A>
          </p>
        </div>
        <aside>
          <h2>{list}</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <A href={`/articole/${o.slug}`}>{o.title}</A>
                <small>{formatDate(o.date)}</small>
              </li>
            ))}
          </ul>
          <p>
            <A href={a.kind === 'noutati' ? '/noutati' : '/ghiduri'}>
              {a.kind === 'noutati' ? 'Toate noutățile' : 'Toate ghidurile'}
            </A>
          </p>
        </aside>
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const a = await articleFor(slug)
  if (!a) return {}
  const title = titleFor(a.title)
  const url = `/articole/${slug}`
  return {
    title,
    description: a.excerpt,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: a.excerpt, url }),
  }
}
