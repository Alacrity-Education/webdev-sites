import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Blocks } from '@/site/Blocks'
import { getBranch, getPage, getPages } from '@/site/content'
import { PageHero } from '@/site/Hero'
import { pageMeta } from '@/site/meta'
import { Band } from '@/site/Office'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) => ((await params).slug ?? ['home']).map(decodeURIComponent).join('/')

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') }))
}

export default async function Page({ params }: Args) {
  const page = await getPage(await slugOf(params))
  if (!page) notFound()
  const f = await getBranch()
  return (
    <main id="continut">
      <PageHero hero={page.hero} />
      {page.hero.type === 'home' && (
        <Band hours={f.hours} avizHours={f.avizHours} closure={f.closure.text} phone={f.contact.phone} phoneHref={f.contact.phoneHref} />
      )}
      <Blocks blocks={page.layout} />
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const slug = await slugOf(params)
  const page = await getPage(slug)
  return page ? pageMeta(page.meta, slug === 'home' ? '/' : `/${slug}`) : {}
}
