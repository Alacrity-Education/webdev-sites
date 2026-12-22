import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getPage, getPages } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'
import { RenderPage } from './RenderPage'

export async function PageBySlug({ slug }: { slug: string }): Promise<React.ReactNode> {
  const page = await getPage(slug)
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const metadataFor = async (slug: string): Promise<Metadata> => {
  const page = await getPage(slug)
  return page ? pageMetadata(page) : {}
}

/** Addresses of one language, without its home page and without the /en in front. */
export const slugsOf = async (lang: Lang) =>
  (await getPages())
    .filter((p) => p.lang === lang && p.slug !== 'home' && p.slug !== 'en')
    .map((p) => ({ slug: p.slug.replace(/^en\//, '').split('/') }))
