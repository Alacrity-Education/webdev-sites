import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { findPages, pathOf } from '@/components/site/content'
import { generateMeta } from '@/utilities/generateMeta'

const bySlug = async (slug: string) => (await findPages({ slug: { equals: slug } }))[0]

/** A page's slug may contain a slash: "activitati/congres" is /activitati/congres. */
export async function SitePage({ slug }: { slug: string }) {
  const page = await bySlug(slug)
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} lang={page.lang} />
}

export const pageMetadata = async (slug: string): Promise<Metadata> => {
  const page = await bySlug(slug)
  const meta = await generateMeta({ doc: (page ?? null) as never, path: pathOf(slug) })
  if (!page) return meta
  const [ro, en] = page.lang === 'ro' ? [pathOf(slug), page.other] : [page.other, pathOf(slug)]
  return { ...meta, alternates: { ...meta.alternates, languages: { ro, en } } }
}
