import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks, type Block } from '@/blocks/RenderBlocks'
import { data } from '@/data'
import { generateMeta } from '@/utilities/generateMeta'

type PageDoc = { slug: string; layout: Block[] }

/** Pages of content/pages. A page under /festivaluri has the slug "festivaluri/<name>". */
export const getPages = async () =>
  (
    await data.find({ collection: 'pages', pagination: false, limit: 0, depth: 3 })
  ).docs as unknown as PageDoc[]

const find = async (slug: string) => (await getPages()).find((p) => p.slug === slug)

export const SitePage = async ({ slug }: { slug: string }) => {
  const page = await find(slug)
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} />
}

export const pageMeta = async (slug: string): Promise<Metadata> =>
  generateMeta({
    doc: ((await find(slug)) ?? null) as never,
    path: slug === 'home' ? '/' : `/${slug}`,
  })
