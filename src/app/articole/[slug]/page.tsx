import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getArticles } from '@/components/site/content'
import { A, Button, formatDate, nb, Paragraphs, Photo } from '@/components/site/ui'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

/** Only articles with a text of their own; the others link to another page. */
const own = async () => (await getArticles()).filter((a) => a.body)

export const dynamicParams = false
export const generateStaticParams = async () => (await own()).map(({ slug }) => ({ slug }))

const find = async ({ params }: Args) => {
  const { slug } = await params
  return (await own()).find((a) => a.slug === slug)
}

export default async function ArticlePage(args: Args) {
  const a = await find(args)
  if (!a?.body) notFound()
  return (
    <article className="section">
      <div className={a.image ? 'wrap article' : 'wrap'}>
        <div className="prose">
          <p className="meta">
            {a.category}, <time dateTime={a.date}>{formatDate(a.date)}</time>
          </p>
          <h1>{nb(a.title)}</h1>
          <Paragraphs text={a.body} />
          <p>
            <A href={a.source}>Articolul complet, pe site-ul oficial</A>
          </p>
          <p className="more">
            <Button link={{ label: 'Toate articolele', href: '/articole' }} line />
          </p>
        </div>
        {a.image && (
          <figure className="figure figure--whole">
            <Photo image={a.image} sizes="(max-width: 900px) 100vw, 560px" eager />
          </figure>
        )}
      </div>
    </article>
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const a = await find(args)
  return generateMeta({
    doc: { meta: { title: a?.title, description: a?.summary } } as never,
    path: `/articole/${a?.slug ?? ''}`,
  })
}
