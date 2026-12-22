import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { findPages, pathOf } from '@/components/site/content'
import { generateMeta } from '@/utilities/generateMeta'

const bySlug = async (slug: string) => (await findPages({ slug: { equals: slug } }))[0]

/** A page's slug may contain a slash: "evenimente/premii" is /evenimente/premii. */
export async function SitePage({ slug }: { slug: string }) {
  const page = await bySlug(slug)
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} />
}

export const pageMetadata = async (slug: string): Promise<Metadata> =>
  generateMeta({ doc: ((await bySlug(slug)) ?? null) as never, path: pathOf(slug) })
