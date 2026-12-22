import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { data } from '@/data'
import { generateMeta, pathFor } from '@/utilities/generateMeta'

export async function generateStaticParams() {
  const pages = await data.find({
    collection: 'pages',
    limit: 1000,
    pagination: false,
    select: { slug: true },
  })
  return pages.docs.filter((doc) => doc.slug !== 'home').map(({ slug }) => ({ slug }))
}

type Args = { params: Promise<{ slug?: string }> }

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const page = await pageBySlug(slug)
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout as unknown as { blockType: string }[]} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  return generateMeta({ doc: await pageBySlug(slug), path: pathFor('pages', slug) })
}

const pageBySlug = cache(async (slug: string) => {
  const result = await data.find({
    collection: 'pages',
    limit: 1,
    pagination: false,
    where: { slug: { equals: slug } },
  })
  return result.docs[0] ?? null
})
