import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks, type Block } from '@/blocks/RenderBlocks'
import { data } from '@/data'
import { generateMeta, pathFor } from '@/utilities/generateMeta'

/** A page's slug may contain a slash: "proiecte/donatii" is /proiecte/donatii. */
type Args = { params: Promise<{ slug?: string[] }> }
type PageDoc = { slug: string; layout: Block[] }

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
const slugOf = async (params: Args['params']) => (await params).slug?.join('/') ?? 'home'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await findPages())
    .filter((p) => p.slug !== 'home')
    .map(({ slug }) => ({ slug: slug.split('/') }))
}

export default async function Page({ params }: Args) {
  const [page] = await findPages({ slug: { equals: await slugOf(params) } })
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} slug={page.slug} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const [page] = await findPages({ slug: { equals: slug } })
  return generateMeta({ doc: (page ?? null) as never, path: pathFor('pages', slug) })
}
