import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React, { cache } from 'react'

import { Blocks } from '@/site/blocks'
import { getPage, getPages } from '@/site/data'
import { generateMeta, pathFor } from '@/utilities/generateMeta'

export async function generateStaticParams() {
  return (await getPages()).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
}

type Args = { params: Promise<{ slug?: string }> }

const load = cache(getPage)

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const page = await load(decodeURIComponent(slug))
  if (!page) notFound()

  return (
    <article>
      {page.intro && (
        <header className="wrap page-head">
          <h1>{page.title}</h1>
          <p className="lead">{page.intro}</p>
        </header>
      )}
      <Blocks blocks={page.layout} />
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const page = await load(decodeURIComponent(slug))
  return generateMeta({ doc: page as never, path: pathFor('pages', slug) })
}
