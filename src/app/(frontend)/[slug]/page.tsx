import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React, { cache } from 'react'

import { RenderBlocks, type SchoolBlock } from '@/blocks/RenderBlocks'
import { PageTransition } from '@/components/PageTransition'
import { data } from '@/data'
import { generateMeta, pathFor } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug?: string }> }

export async function generateStaticParams() {
  const pages = await data.find({ collection: 'pages', limit: 0, pagination: false })
  return pages.docs.filter((d) => d.slug !== 'home').map(({ slug }) => ({ slug }))
}

const queryPage = cache(async (slug: string) => {
  const found = await data.find({ collection: 'pages', limit: 1, where: { slug: { equals: slug } } })
  return found.docs[0] ?? null
})

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const page = await queryPage(slug)
  if (!page) notFound()
  return (
    <PageTransition key={slug}>
      <article className="page">
        <RenderBlocks blocks={page.layout as unknown as SchoolBlock[]} />
      </article>
    </PageTransition>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  return generateMeta({ doc: await queryPage(slug), path: pathFor('pages', slug) })
}
