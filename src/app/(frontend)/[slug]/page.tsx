import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { InnerPage } from '@/blocks/flag/InnerPage'
import { RenderBlocks, type Block } from '@/blocks/RenderBlocks'
import { data } from '@/data'
import { generateMeta, pathFor } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug?: string }> }
type PageDoc = {
  slug: string
  title: string
  lead?: string
  layout: Block[]
  meta: { title: string; description: string }
}

const findPages = async (where?: Record<string, unknown>) => {
  const res = await data.find({
    collection: 'pages',
    pagination: false,
    limit: 0,
    depth: 3,
    where: where as never,
  })
  return res.docs as unknown as PageDoc[]
}

export const dynamicParams = false

export async function generateStaticParams() {
  return (await findPages()).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
}

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const [page] = await findPages({ slug: { equals: slug } })
  if (!page) notFound()
  const blocks = <RenderBlocks blocks={page.layout} />
  if (slug === 'home') return <main id="continut">{blocks}</main>
  return (
    <InnerPage path={`/${slug}`} title={page.title} lead={page.lead}>
      {blocks}
    </InnerPage>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const [page] = await findPages({ slug: { equals: slug } })
  return generateMeta({ doc: (page ?? null) as never, path: pathFor('pages', slug) })
}
