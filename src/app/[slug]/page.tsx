import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPages } from '@/bjbraila/data'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { SITE_TITLE, titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug?: string }> }

const pageFor = async (slug = 'home') => (await getPages()).find((p) => p.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getPages()).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
}

export default async function Page({ params }: Args) {
  const page = await pageFor((await params).slug)
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const page = await pageFor(slug)
  if (!page) return {}
  const title = slug === 'home' ? SITE_TITLE : titleFor(page.meta.title ?? page.title)
  const url = slug === 'home' ? '/' : `/${slug}`
  const { description } = page.meta
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description, url }),
  }
}
