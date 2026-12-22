import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Blocks } from '@/muzeu/Blocks'
import { getPage, getPages } from '@/muzeu/content'
import { PageHero } from '@/muzeu/Hero'
import { pageMeta } from '@/muzeu/meta'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) => ((await params).slug ?? ['home']).map(decodeURIComponent).join('/')

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') }))
}

export default async function Page({ params }: Args) {
  const page = await getPage(await slugOf(params))
  if (!page) notFound()
  return (
    <main id="continut">
      <PageHero hero={page.hero} />
      <Blocks blocks={page.layout} />
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  if (!page) return {}
  return pageMeta(page.meta, slug === 'home' ? '/' : `/${slug}`, page.hero.image)
}
