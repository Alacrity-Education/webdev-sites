import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Blocks, PageHero } from '@/muzeu/Blocks'
import { getPage, getPages } from '@/muzeu/content'
import { pageMeta } from '@/muzeu/meta'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) =>
  ((await params).slug ?? ['home']).map(decodeURIComponent).join('/')

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') }))
}

export default async function Page({ params }: Args) {
  const page = await getPage(await slugOf(params))
  if (!page) notFound()
  return (
    <>
      <PageHero hero={page.hero} />
      <Blocks blocks={page.layout} />
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  return page ? pageMeta(page.meta, slug === 'home' ? '/' : `/${slug}`) : {}
}
